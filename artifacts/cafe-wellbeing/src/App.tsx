import { useGame } from './hooks/useGame';
import CafeBackground from './components/CafeBackground';
import StudentNPC from './components/StudentNPC';
import DialogBox from './components/DialogBox';
import DrinkMenu from './components/DrinkMenu';
import JournalPanel from './components/JournalPanel';

export default function App() {
  const {
    state,
    openDialog,
    advanceDialog,
    openDrinkMenu,
    serveDrink,
    closeDialog,
    toggleJournal,
    getFriendshipLevel,
  } = useGame();

  const journalEntries = Object.values(state.journal);

  return (
    <div style={{
      position: 'fixed', inset: 0,
      overflow: 'hidden',
      background: '#F5E6CC',
      fontFamily: 'Georgia, serif',
    }}>
      {/* Café scene */}
      <CafeBackground />

      {/* Students */}
      {state.students
        .filter((s) => s.state !== 'gone')
        .map((student) => (
          <StudentNPC
            key={student.instanceId}
            student={student}
            friendshipLevel={getFriendshipLevel(student.templateId)}
            onClick={openDialog}
            isDialogOpen={state.activeDialog?.studentInstanceId === student.instanceId}
          />
        ))}

      {/* HUD */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '10px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'linear-gradient(180deg, rgba(255,245,220,0.95) 0%, rgba(255,245,220,0) 100%)',
        pointerEvents: 'none',
      }}>
        {/* Journal button */}
        <button
          onClick={toggleJournal}
          style={{
            pointerEvents: 'auto',
            background: 'linear-gradient(135deg, #8B5E3C 0%, #C4956A 100%)',
            border: 'none',
            borderRadius: 24,
            padding: '8px 16px',
            color: '#FFF8EE',
            cursor: 'pointer',
            fontFamily: 'Georgia, serif',
            fontSize: 'clamp(10px, 1.5vw, 13px)',
            fontWeight: 'bold',
            boxShadow: '0 3px 12px rgba(100,50,20,0.3)',
            display: 'flex', alignItems: 'center', gap: 6,
            transition: 'transform 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <span>📓</span>
          <span>Journal</span>
          {journalEntries.length > 0 && (
            <span style={{
              background: 'rgba(255,255,255,0.25)',
              borderRadius: 10,
              padding: '1px 6px',
              fontSize: 11,
            }}>
              {journalEntries.length}
            </span>
          )}
        </button>

        {/* Title */}
        <div style={{
          textAlign: 'center',
          pointerEvents: 'none',
        }}>
          <div style={{
            fontFamily: 'Georgia, serif',
            fontWeight: 'bold',
            fontSize: 'clamp(12px, 2vw, 18px)',
            color: '#4A2410',
            textShadow: '0 1px 2px rgba(255,255,255,0.6)',
            letterSpacing: 0.5,
          }}>
            The Corner Café
          </div>
          <div style={{
            fontSize: 'clamp(8px, 1vw, 10px)',
            color: '#8B6A5A',
            fontStyle: 'italic',
          }}>
            a place to be remembered
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', gap: 12, alignItems: 'center',
          pointerEvents: 'none',
        }}>
          {state.totalDrinksServed > 0 && (
            <div style={{
              background: 'rgba(255,248,238,0.9)',
              border: '1px solid #C4956A',
              borderRadius: 16,
              padding: '5px 12px',
              display: 'flex', alignItems: 'center', gap: 5,
              boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            }}>
              <span style={{ fontSize: 14 }}>☕</span>
              <span style={{ fontSize: 'clamp(9px, 1.2vw, 12px)', color: '#4A2410', fontWeight: 'bold' }}>
                {state.totalDrinksServed}
              </span>
            </div>
          )}
          {state.happinessScore > 0 && (
            <div style={{
              background: 'rgba(255,248,238,0.9)',
              border: '1px solid #E86A5A',
              borderRadius: 16,
              padding: '5px 12px',
              display: 'flex', alignItems: 'center', gap: 5,
              boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
            }}>
              <span style={{ fontSize: 14 }}>♥</span>
              <span style={{ fontSize: 'clamp(9px, 1.2vw, 12px)', color: '#E86A5A', fontWeight: 'bold' }}>
                {state.happinessScore}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Ambient message (only when no students) */}
      {state.students.filter((s) => s.state !== 'gone').length === 0 && (
        <div style={{
          position: 'fixed', bottom: '12%', left: '50%', transform: 'translateX(-50%)',
          zIndex: 5,
          textAlign: 'center',
          animation: 'fade-in 1s ease',
        }}>
          <div style={{
            background: 'rgba(255,248,238,0.88)',
            border: '1px solid #D4B898',
            borderRadius: 14,
            padding: '10px 20px',
            fontFamily: 'Georgia, serif',
            fontSize: 'clamp(9px, 1.3vw, 12px)',
            color: '#8B5E3C',
            fontStyle: 'italic',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          }}>
            The café is quiet... students will arrive soon ☕
          </div>
        </div>
      )}

      {/* Dialog */}
      {state.activeDialog && !state.drinkMenuOpen && (
        <DialogBox
          dialog={state.activeDialog}
          onAdvance={advanceDialog}
          onOpenDrinkMenu={openDrinkMenu}
          onClose={closeDialog}
        />
      )}

      {/* Drink menu */}
      {state.drinkMenuOpen && (
        <DrinkMenu
          onSelect={serveDrink}
          onClose={closeDialog}
        />
      )}

      {/* Journal panel */}
      {state.journalOpen && (
        <JournalPanel
          entries={journalEntries}
          onClose={toggleJournal}
        />
      )}

      {/* Welcome hint on first load */}
      {journalEntries.length === 0 && state.students.filter(s => s.state === 'queueing' || s.state === 'ordering').length > 0 && !state.activeDialog && (
        <div style={{
          position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          zIndex: 20,
          textAlign: 'center',
          pointerEvents: 'none',
          animation: 'float-hint 3s ease-in-out infinite',
        }}>
          <div style={{
            background: 'rgba(255,248,238,0.92)',
            border: '1.5px solid #C4956A',
            borderRadius: 16,
            padding: '14px 24px',
            fontFamily: 'Georgia, serif',
            fontSize: 'clamp(10px, 1.5vw, 13px)',
            color: '#6B4423',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
            lineHeight: 1.7,
          }}>
            <div style={{ fontSize: 20, marginBottom: 6 }}>👋</div>
            <div>Someone's at the counter!</div>
            <div style={{ fontSize: 'smaller', opacity: 0.8, marginTop: 4 }}>Click on them to start a conversation</div>
          </div>
        </div>
      )}
    </div>
  );
}
