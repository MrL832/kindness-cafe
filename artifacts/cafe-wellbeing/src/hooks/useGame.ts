import { useReducer, useEffect, useRef, useCallback } from 'react';
import { GameState, LiveStudent, JournalEntry, ActiveDialog, DrinkType, StudentState } from '../game/types';
import { STUDENT_TEMPLATES } from '../game/studentData';
import { ENTRANCE, EXIT, QUEUE_POSITIONS, TABLE_POSITIONS } from '../game/positions';
import { playCorrectDrinkSound, playServeDrinkSound } from '../game/sounds';

const NUM_TABLES = TABLE_POSITIONS.length;
const MAX_CONCURRENT = 3;
const SPAWN_INTERVAL_MS = 16000;
const SEATED_DURATION_MS = 42000;
const MOVE_INTERVAL_MS = 80;

function makeId() {
  return Math.random().toString(36).slice(2, 9);
}

function loadJournal(): Record<string, JournalEntry> {
  try {
    const s = localStorage.getItem('cafe_journal');
    if (s) return JSON.parse(s);
  } catch {}
  return {};
}

function loadFriendship(): Record<string, number> {
  try {
    const s = localStorage.getItem('cafe_friendship');
    if (s) return JSON.parse(s);
  } catch {}
  return {};
}

function saveJournal(j: Record<string, JournalEntry>) {
  localStorage.setItem('cafe_journal', JSON.stringify(j));
}

function saveFriendship(f: Record<string, number>) {
  localStorage.setItem('cafe_friendship', JSON.stringify(f));
}

function getFriendship(map: Record<string, number>, id: string) {
  return map[id] ?? 0;
}

function moveToward(
  px: number, py: number,
  tx: number, ty: number,
  speed: number
): [number, number] {
  const dx = tx - px, dy = ty - py;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist < speed) return [tx, ty];
  return [px + (dx / dist) * speed, py + (dy / dist) * speed];
}

interface ExtendedState extends GameState {
  friendshipMap: Record<string, number>;
}

type Action =
  | { type: 'SPAWN'; templateId: string }
  | { type: 'TICK' }
  | { type: 'MARK_QUEUING'; instanceId: string }
  | { type: 'OPEN_DIALOG'; instanceId: string }
  | { type: 'ADVANCE_DIALOG' }
  | { type: 'OPEN_DRINK_MENU' }
  | { type: 'SERVE_DRINK'; drink: DrinkType }
  | { type: 'CLOSE_DIALOG' }
  | { type: 'START_LEAVING'; instanceId: string }
  | { type: 'REMOVE'; instanceId: string }
  | { type: 'TOGGLE_JOURNAL' };

function reducer(state: ExtendedState, action: Action): ExtendedState {
  switch (action.type) {

    case 'SPAWN': {
      const tmpl = STUDENT_TEMPLATES.find(t => t.id === action.templateId);
      if (!tmpl) return state;

      const occupiedQ = new Set(
        state.students
          .filter(s => s.state === 'queueing' || s.state === 'ordering' || s.state === 'entering')
          .map(s => s.queueIndex)
      );
      let qi = 0;
      while (occupiedQ.has(qi) && qi < QUEUE_POSITIONS.length - 1) qi++;

      const friendship = getFriendship(state.friendshipMap, tmpl.id);
      const prevEntry = state.journal[tmpl.id];
      const visitCount = prevEntry ? prevEntry.visitCount + 1 : 1;

      const student: LiveStudent = {
        instanceId: makeId(),
        templateId: tmpl.id,
        name: tmpl.name,
        faceColor: tmpl.faceColor,
        hairColor: tmpl.hairColor,
        clothesColor: tmpl.clothesColor,
        stressType: tmpl.stressType,
        favoriteDrink: tmpl.favoriteDrink,
        state: 'entering',
        position: { ...ENTRANCE },
        targetPosition: QUEUE_POSITIONS[qi],
        tableIndex: null,
        queueIndex: qi,
        drinkServedThisVisit: false,
        visitCount,
      };

      const entry: JournalEntry = prevEntry
        ? { ...prevEntry, visitCount, friendshipLevel: friendship }
        : {
            studentId: tmpl.id,
            name: tmpl.name,
            faceColor: tmpl.faceColor,
            hairColor: tmpl.hairColor,
            clothesColor: tmpl.clothesColor,
            stressType: tmpl.stressType,
            friendshipLevel: friendship,
            favoriteDrinkDiscovered: false,
            favoriteDrink: tmpl.favoriteDrink,
            notes: [tmpl.journalNotes[0]],
            visitCount: 1,
          };

      const newJournal = { ...state.journal, [tmpl.id]: entry };
      saveJournal(newJournal);

      return { ...state, students: [...state.students, student], journal: newJournal };
    }

    case 'TICK': {
      const SPEED = 0.55;
      return {
        ...state,
        students: state.students.map(s => {
          if (s.state === 'queueing' || s.state === 'ordering' || s.state === 'seated') return s;
          const [nx, ny] = moveToward(s.position.x, s.position.y, s.targetPosition.x, s.targetPosition.y, SPEED);
          return { ...s, position: { x: nx, y: ny } };
        }),
      };
    }

    case 'MARK_QUEUING': {
      return {
        ...state,
        students: state.students.map(s =>
          s.instanceId === action.instanceId && s.state === 'entering'
            ? { ...s, state: 'queueing' as StudentState }
            : s
        ),
      };
    }

    case 'OPEN_DIALOG': {
      const student = state.students.find(s => s.instanceId === action.instanceId);
      if (!student) return state;
      const tmpl = STUDENT_TEMPLATES.find(t => t.id === student.templateId);
      if (!tmpl) return state;
      const friendship = getFriendship(state.friendshipMap, student.templateId);

      let lines: string[];
      if (student.state === 'seated') {
        const tier = Math.min(Math.floor(friendship / 2), tmpl.tableLines.length - 1);
        lines = tmpl.tableLines[Math.max(tier, 0)] ?? tmpl.firstVisitLines;
      } else if (student.visitCount === 1) {
        lines = tmpl.firstVisitLines;
      } else {
        const tier = Math.min(Math.floor(friendship / 2), tmpl.repeatVisitLines.length - 1);
        lines = tmpl.repeatVisitLines[Math.max(tier, 0)] ?? tmpl.firstVisitLines;
      }

      const dialog: ActiveDialog = {
        studentInstanceId: action.instanceId,
        studentName: student.name,
        lines,
        currentIndex: 0,
        phase: 'talking',
      };

      // Enrich journal notes
      const prevEntry = state.journal[student.templateId];
      if (prevEntry) {
        const allNotes = [...new Set([...prevEntry.notes, ...tmpl.journalNotes])];
        const newJournal = { ...state.journal, [student.templateId]: { ...prevEntry, notes: allNotes } };
        saveJournal(newJournal);
        return {
          ...state,
          activeDialog: dialog,
          journalOpen: false,
          journal: newJournal,
          students: state.students.map(s =>
            s.instanceId === action.instanceId && s.state === 'queueing'
              ? { ...s, state: 'ordering' as StudentState }
              : s
          ),
        };
      }

      return {
        ...state,
        activeDialog: dialog,
        journalOpen: false,
        students: state.students.map(s =>
          s.instanceId === action.instanceId && s.state === 'queueing'
            ? { ...s, state: 'ordering' as StudentState }
            : s
        ),
      };
    }

    case 'ADVANCE_DIALOG': {
      if (!state.activeDialog) return state;
      const { currentIndex, lines, phase } = state.activeDialog;
      const isLast = currentIndex >= lines.length - 1;

      if (!isLast) {
        return { ...state, activeDialog: { ...state.activeDialog, currentIndex: currentIndex + 1 } };
      }

      // End of lines
      const student = state.students.find(s => s.instanceId === state.activeDialog?.studentInstanceId);

      if (phase === 'talking' && student?.state === 'ordering') {
        return { ...state, activeDialog: { ...state.activeDialog, phase: 'drink_prompt' } };
      }

      // If drink_responded or seated conversation: just close
      return { ...state, activeDialog: null };
    }

    case 'OPEN_DRINK_MENU': {
      return { ...state, drinkMenuOpen: true, activeDialog: null };
    }

    case 'SERVE_DRINK': {
      const orderingStudent = state.students.find(s => s.state === 'ordering');
      if (!orderingStudent) return { ...state, drinkMenuOpen: false };
      const tmpl = STUDENT_TEMPLATES.find(t => t.id === orderingStudent.templateId);
      if (!tmpl) return { ...state, drinkMenuOpen: false };

      const isCorrect = action.drink === orderingStudent.favoriteDrink;
      const delta = isCorrect ? 2 : 1;
      const prevFriendship = getFriendship(state.friendshipMap, orderingStudent.templateId);
      const newFriendship = Math.min(5, prevFriendship + delta);
      const newFriendshipMap = { ...state.friendshipMap, [orderingStudent.templateId]: newFriendship };
      saveFriendship(newFriendshipMap);

      const freeTable = state.tableOccupancy.findIndex(v => v === null);
      const tableIndex = freeTable >= 0 ? freeTable : null;
      const newOccupancy = [...state.tableOccupancy];
      if (tableIndex !== null) newOccupancy[tableIndex] = orderingStudent.instanceId;

      const newJournal = { ...state.journal };
      const entry = newJournal[orderingStudent.templateId];
      if (entry) {
        newJournal[orderingStudent.templateId] = {
          ...entry,
          friendshipLevel: newFriendship,
          favoriteDrinkDiscovered: isCorrect ? true : entry.favoriteDrinkDiscovered,
        };
        saveJournal(newJournal);
      }

      const responseLines = isCorrect ? tmpl.drinkAcceptedLines : tmpl.drinkWrongLines;

      const tableTarget = tableIndex !== null ? TABLE_POSITIONS[tableIndex] : EXIT;

      return {
        ...state,
        drinkMenuOpen: false,
        activeDialog: {
          studentInstanceId: orderingStudent.instanceId,
          studentName: orderingStudent.name,
          lines: responseLines,
          currentIndex: 0,
          phase: 'drink_responded',
        },
        students: state.students.map(s =>
          s.instanceId === orderingStudent.instanceId
            ? {
                ...s,
                state: (tableIndex !== null ? 'seated' : 'leaving') as StudentState,
                targetPosition: tableTarget,
                position: tableTarget,
                tableIndex,
                drinkServedThisVisit: true,
              }
            : s
        ),
        tableOccupancy: newOccupancy,
        friendshipMap: newFriendshipMap,
        journal: newJournal,
        totalDrinksServed: state.totalDrinksServed + 1,
        happinessScore: state.happinessScore + (isCorrect ? 10 : 5),
      };
    }

    case 'CLOSE_DIALOG': {
      const student = state.students.find(
        s => s.instanceId === state.activeDialog?.studentInstanceId
      );

      // If they were ordering but we closed without serving, seat them anyway
      if (student?.state === 'ordering') {
        const freeTable = state.tableOccupancy.findIndex(v => v === null);
        const tableIndex = freeTable >= 0 ? freeTable : null;
        const newOccupancy = [...state.tableOccupancy];
        if (tableIndex !== null) newOccupancy[tableIndex] = student.instanceId;
        const tableTarget = tableIndex !== null ? TABLE_POSITIONS[tableIndex] : EXIT;

        return {
          ...state,
          activeDialog: null,
          drinkMenuOpen: false,
          tableOccupancy: newOccupancy,
          students: state.students.map(s =>
            s.instanceId === student.instanceId
              ? {
                  ...s,
                  state: (tableIndex !== null ? 'seated' : 'leaving') as StudentState,
                  targetPosition: tableTarget,
                  position: tableTarget,
                  tableIndex,
                }
              : s
          ),
        };
      }

      return { ...state, activeDialog: null, drinkMenuOpen: false };
    }

    case 'START_LEAVING': {
      const student = state.students.find(s => s.instanceId === action.instanceId);
      if (!student) return state;
      const newOccupancy = [...state.tableOccupancy];
      if (student.tableIndex !== null) newOccupancy[student.tableIndex] = null;
      return {
        ...state,
        tableOccupancy: newOccupancy,
        students: state.students.map(s =>
          s.instanceId === action.instanceId
            ? { ...s, state: 'leaving' as StudentState, targetPosition: EXIT }
            : s
        ),
      };
    }

    case 'REMOVE': {
      return { ...state, students: state.students.filter(s => s.instanceId !== action.instanceId) };
    }

    case 'TOGGLE_JOURNAL': {
      return { ...state, journalOpen: !state.journalOpen, activeDialog: null };
    }

    default:
      return state;
  }
}

const initial: ExtendedState = {
  students: [],
  journal: loadJournal(),
  tableOccupancy: Array(NUM_TABLES).fill(null),
  activeDialog: null,
  drinkMenuOpen: false,
  journalOpen: false,
  totalDrinksServed: 0,
  happinessScore: 0,
  friendshipMap: loadFriendship(),
};

export function useGame() {
  const [state, dispatch] = useReducer(reducer, initial);

  // Stable ref to always see fresh students in timer callbacks
  const studentsRef = useRef<LiveStudent[]>(state.students);
  useEffect(() => { studentsRef.current = state.students; }, [state.students]);

  const usedTemplatesRef = useRef<string[]>([]);
  const seatedTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  // Movement tick
  useEffect(() => {
    const id = setInterval(() => dispatch({ type: 'TICK' }), MOVE_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  // Arrival check
  useEffect(() => {
    state.students.forEach(s => {
      const dx = s.position.x - s.targetPosition.x;
      const dy = s.position.y - s.targetPosition.y;
      if (Math.sqrt(dx * dx + dy * dy) < 1.2) {
        if (s.state === 'entering') dispatch({ type: 'MARK_QUEUING', instanceId: s.instanceId });
        if (s.state === 'leaving') dispatch({ type: 'REMOVE', instanceId: s.instanceId });
      }
    });
  }, [state.students]);

  // Seated timers
  useEffect(() => {
    state.students.forEach(s => {
      if (s.state === 'seated' && !seatedTimersRef.current[s.instanceId]) {
        seatedTimersRef.current[s.instanceId] = setTimeout(() => {
          dispatch({ type: 'START_LEAVING', instanceId: s.instanceId });
          delete seatedTimersRef.current[s.instanceId];
        }, SEATED_DURATION_MS + Math.random() * 15000);
      }
    });
    const alive = new Set(state.students.map(s => s.instanceId));
    Object.keys(seatedTimersRef.current).forEach(id => {
      if (!alive.has(id)) {
        clearTimeout(seatedTimersRef.current[id]);
        delete seatedTimersRef.current[id];
      }
    });
  }, [state.students]);

  // Spawn loop — uses ref so never stale
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    const scheduleNext = () => {
      const delay = SPAWN_INTERVAL_MS + Math.random() * 12000;
      timer = setTimeout(() => {
        const students = studentsRef.current;
        const active = students.filter(s => s.state !== 'gone').length;
        const inQueue = students.filter(
          s => s.state === 'queueing' || s.state === 'ordering' || s.state === 'entering'
        ).length;

        if (active < MAX_CONCURRENT && inQueue < QUEUE_POSITIONS.length) {
          const available = STUDENT_TEMPLATES.filter(
            t => !students.some(s => s.templateId === t.id && s.state !== 'leaving')
          );
          if (available.length > 0) {
            const notRecent = available.filter(
              t => !usedTemplatesRef.current.slice(-3).includes(t.id)
            );
            const pool = notRecent.length > 0 ? notRecent : available;
            const tmpl = pool[Math.floor(Math.random() * pool.length)];
            usedTemplatesRef.current.push(tmpl.id);
            if (usedTemplatesRef.current.length > 6) usedTemplatesRef.current.shift();
            dispatch({ type: 'SPAWN', templateId: tmpl.id });
          }
        }
        scheduleNext();
      }, delay);
    };

    scheduleNext();
    return () => clearTimeout(timer);
  }, []);

  // Initial spawn
  useEffect(() => {
    const t1 = setTimeout(() => dispatch({ type: 'SPAWN', templateId: 'maya' }), 1000);
    const t2 = setTimeout(() => dispatch({ type: 'SPAWN', templateId: 'theo' }), 7000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const openDialog = useCallback((instanceId: string) => {
    dispatch({ type: 'OPEN_DIALOG', instanceId });
  }, []);

  const advanceDialog = useCallback(() => {
    dispatch({ type: 'ADVANCE_DIALOG' });
  }, []);

  const openDrinkMenu = useCallback(() => {
    dispatch({ type: 'OPEN_DRINK_MENU' });
  }, []);

  const serveDrink = useCallback((drink: DrinkType) => {
    const orderingStudent = studentsRef.current.find(s => s.state === 'ordering');
    if (orderingStudent) {
      if (drink === orderingStudent.favoriteDrink) {
        playCorrectDrinkSound();
      } else {
        playServeDrinkSound();
      }
    }
    dispatch({ type: 'SERVE_DRINK', drink });
  }, []);

  const closeDialog = useCallback(() => {
    dispatch({ type: 'CLOSE_DIALOG' });
  }, []);

  const toggleJournal = useCallback(() => {
    dispatch({ type: 'TOGGLE_JOURNAL' });
  }, []);

  const getFriendshipLevel = useCallback(
    (studentId: string) => getFriendship(state.friendshipMap, studentId),
    [state.friendshipMap]
  );

  return { state, openDialog, advanceDialog, openDrinkMenu, serveDrink, closeDialog, toggleJournal, getFriendshipLevel };
}
