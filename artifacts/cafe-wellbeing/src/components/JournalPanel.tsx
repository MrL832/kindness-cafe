import { JournalEntry } from '../game/types';
import { getDrinkById } from '../game/drinks';

const STRESS_LABELS: Record<string, string> = {
  exams: 'Exam Stress',
  homesickness: 'Homesickness',
  loneliness: 'Loneliness',
  performance: 'Performance Anxiety',
  friendships: 'Friend Drama',
  identity: 'Finding Themselves',
};

const STRESS_COLORS: Record<string, string> = {
  exams: '#E8A87C',
  homesickness: '#7BA7BC',
  loneliness: '#9B8BB4',
  performance: '#C9A0DC',
  friendships: '#F4A261',
  identity: '#819171',
};

interface Props {
  entries: JournalEntry[];
  onClose: () => void;
}

function HeartRow({ level }: { level: number }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} style={{ fontSize: 12, color: i < level ? '#E86A5A' : '#D4B8A8' }}>
          {i < level ? '♥' : '♡'}
        </span>
      ))}
    </div>
  );
}

function StudentFaceSmall({ entry }: { entry: JournalEntry }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
      <div style={{ width: 20, height: 10, borderRadius: '50% 50% 0 0', background: entry.hairColor, marginBottom: -3 }} />
      <div style={{ width: 20, height: 20, borderRadius: '50%', background: entry.faceColor, border: '1px solid rgba(0,0,0,0.1)', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 6, left: 4, width: 3, height: 3, borderRadius: '50%', background: '#2C1810' }} />
        <div style={{ position: 'absolute', top: 6, right: 4, width: 3, height: 3, borderRadius: '50%', background: '#2C1810' }} />
        <div style={{ position: 'absolute', bottom: 4, left: '50%', transform: 'translateX(-50%)', width: 8, height: 3, borderRadius: '0 0 4px 4px', border: '1px solid #2C1810', borderTop: 'none' }} />
      </div>
      <div style={{ width: 18, height: 18, borderRadius: '3px 3px 1px 1px', background: entry.clothesColor, marginTop: 1 }} />
    </div>
  );
}

export default function JournalPanel({ entries, onClose }: Props) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 250,
      background: 'rgba(60,30,10,0.4)',
      display: 'flex', justifyContent: 'flex-end',
      animation: 'fade-in 0.2s ease',
      backdropFilter: 'blur(2px)',
    }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%', maxWidth: 380,
          height: '100%',
          background: 'linear-gradient(180deg, #FFF8EE 0%, #FFF3E0 100%)',
          borderLeft: '2px solid #C4956A',
          overflowY: 'auto',
          animation: 'slide-right 0.3s ease-out',
          boxShadow: '-8px 0 32px rgba(80,40,10,0.25)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #8B5E3C 0%, #C4956A 100%)',
          padding: '20px 20px 16px',
          position: 'sticky', top: 0, zIndex: 10,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: 'Georgia, serif', fontWeight: 'bold', color: '#FFF8EE', fontSize: 18, marginBottom: 2 }}>
                📓 My Journal
              </div>
              <div style={{ fontFamily: 'Georgia, serif', color: 'rgba(255,248,238,0.8)', fontSize: 11, fontStyle: 'italic' }}>
                {entries.length} {entries.length === 1 ? 'student' : 'students'} met
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.2)', border: 'none',
                color: '#FFF8EE', borderRadius: 20,
                width: 32, height: 32, cursor: 'pointer',
                fontSize: 18, fontWeight: 'bold',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              ×
            </button>
          </div>
        </div>

        {/* Entries */}
        <div style={{ padding: '16px 16px 24px' }}>
          {entries.length === 0 && (
            <div style={{
              textAlign: 'center', padding: '48px 24px',
              fontFamily: 'Georgia, serif', color: '#8B6A5A',
              fontStyle: 'italic', lineHeight: 1.8,
            }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>✨</div>
              <div>Your journal is empty.</div>
              <div>Chat with students in the café</div>
              <div>and they'll appear here.</div>
            </div>
          )}

          {entries.map((entry) => {
            const stressColor = STRESS_COLORS[entry.stressType] ?? '#C4956A';
            return (
              <div
                key={entry.studentId}
                style={{
                  background: 'white',
                  border: '1.5px solid #E8D4B8',
                  borderRadius: 14,
                  padding: '14px 16px',
                  marginBottom: 12,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                }}
              >
                {/* Student header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 10 }}>
                  <StudentFaceSmall entry={entry} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: 'Georgia, serif', fontWeight: 'bold', color: '#3D2410', fontSize: 14, marginBottom: 3 }}>
                      {entry.name}
                    </div>
                    <HeartRow level={entry.friendshipLevel} />
                    <div style={{ marginTop: 4 }}>
                      <span style={{
                        background: stressColor,
                        color: 'white',
                        fontSize: 9,
                        padding: '2px 7px',
                        borderRadius: 20,
                        fontFamily: 'Georgia, serif',
                        fontWeight: 'bold',
                        opacity: 0.9,
                      }}>
                        {STRESS_LABELS[entry.stressType]}
                      </span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: 10, color: '#8B6A5A', fontFamily: 'Georgia, serif' }}>
                    {entry.visitCount} {entry.visitCount === 1 ? 'visit' : 'visits'}
                  </div>
                </div>

                {/* Favorite drink */}
                {entry.favoriteDrinkDiscovered ? (
                  <div style={{
                    background: '#FFF5E0',
                    border: '1px solid #E8C87A',
                    borderRadius: 8,
                    padding: '7px 10px',
                    marginBottom: 8,
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <span style={{ fontSize: 14 }}>{getDrinkById(entry.favoriteDrink).emoji}</span>
                    <div>
                      <div style={{ fontSize: 9, color: '#8B6A5A', fontFamily: 'Georgia, serif', marginBottom: 1 }}>Favourite drink</div>
                      <div style={{ fontSize: 12, color: '#4A2410', fontFamily: 'Georgia, serif', fontWeight: 'bold' }}>
                        {getDrinkById(entry.favoriteDrink).name}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{
                    background: '#F8F0E8',
                    border: '1px dashed #D4B898',
                    borderRadius: 8,
                    padding: '7px 10px',
                    marginBottom: 8,
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <span style={{ fontSize: 14, opacity: 0.4 }}>☕</span>
                    <div style={{ fontSize: 11, color: '#8B6A5A', fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
                      Favourite drink unknown...
                    </div>
                  </div>
                )}

                {/* Notes */}
                {entry.notes.length > 0 && (
                  <div>
                    <div style={{ fontSize: 9, color: '#8B6A5A', fontFamily: 'Georgia, serif', marginBottom: 5, fontWeight: 'bold', letterSpacing: 0.5, textTransform: 'uppercase' }}>
                      Notes
                    </div>
                    {entry.notes.map((note, i) => (
                      <div key={i} style={{
                        display: 'flex', alignItems: 'flex-start', gap: 6,
                        marginBottom: 4,
                      }}>
                        <span style={{ color: '#C4956A', fontSize: 8, marginTop: 3, flexShrink: 0 }}>✦</span>
                        <span style={{ fontSize: 11, color: '#5A3A20', fontFamily: 'Georgia, serif', lineHeight: 1.5 }}>
                          {note}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <div style={{
          padding: '12px 20px 24px',
          textAlign: 'center',
          fontFamily: 'Georgia, serif',
          fontSize: 10,
          color: '#8B6A5A',
          fontStyle: 'italic',
          lineHeight: 1.7,
        }}>
          Small acts of kindness build something lasting.
          <br />Keep listening. Keep remembering.
        </div>
      </div>
    </div>
  );
}
