import { ActiveDialog } from '../game/types';

interface Props {
  dialog: ActiveDialog;
  onAdvance: () => void;
  onOpenDrinkMenu: () => void;
  onClose: () => void;
}

export default function DialogBox({ dialog, onAdvance, onOpenDrinkMenu, onClose }: Props) {
  const { studentName, lines, currentIndex, phase } = dialog;
  const isLast = currentIndex >= lines.length - 1;

  const handleClick = () => {
    if (phase === 'drink_prompt') return;
    if (!isLast) {
      onAdvance();
    } else {
      onAdvance();
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
      pointerEvents: 'none',
    }}>
      <div style={{
        width: '100%', maxWidth: 700,
        margin: '0 auto 24px',
        padding: '0 16px',
        pointerEvents: 'auto',
        animation: 'slide-up 0.3s ease-out',
      }}>
        {/* Dialog card */}
        <div style={{
          background: 'linear-gradient(135deg, #FFF8EE 0%, #FFF3E0 100%)',
          border: '2px solid #C4956A',
          borderRadius: 16,
          boxShadow: '0 8px 32px rgba(100,60,20,0.2)',
          overflow: 'hidden',
        }}>
          {/* Header */}
          <div style={{
            background: 'linear-gradient(90deg, #D4956A 0%, #C4856A 100%)',
            padding: '10px 16px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div style={{
              fontFamily: 'Georgia, serif',
              fontWeight: 'bold',
              color: '#FFF8EE',
              fontSize: 'clamp(12px, 2vw, 15px)',
              letterSpacing: 0.5,
            }}>
              {studentName}
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                color: '#FFF8EE',
                borderRadius: 20,
                width: 24, height: 24,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, fontWeight: 'bold',
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>

          {/* Dialog text */}
          <div
            style={{
              padding: '16px 20px',
              minHeight: 80,
              cursor: phase === 'drink_prompt' ? 'default' : 'pointer',
            }}
            onClick={phase !== 'drink_prompt' ? handleClick : undefined}
          >
            {phase === 'drink_prompt' ? (
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: 'Georgia, serif',
                  color: '#4A2E1A',
                  fontSize: 'clamp(11px, 1.8vw, 14px)',
                  lineHeight: 1.7,
                  marginBottom: 14,
                  fontStyle: 'italic',
                }}>
                  Would you like to offer them something to drink?
                </div>
                <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <button
                    onClick={onOpenDrinkMenu}
                    style={{
                      background: 'linear-gradient(135deg, #D4956A 0%, #C4856A 100%)',
                      border: 'none',
                      color: '#FFF8EE',
                      borderRadius: 20,
                      padding: '8px 20px',
                      cursor: 'pointer',
                      fontFamily: 'Georgia, serif',
                      fontSize: 13,
                      fontWeight: 'bold',
                      boxShadow: '0 2px 8px rgba(180,100,50,0.3)',
                      transition: 'transform 0.1s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  >
                    ☕ Choose a drink
                  </button>
                  <button
                    onClick={onClose}
                    style={{
                      background: 'transparent',
                      border: '1.5px solid #C4956A',
                      color: '#8B5E3C',
                      borderRadius: 20,
                      padding: '8px 20px',
                      cursor: 'pointer',
                      fontFamily: 'Georgia, serif',
                      fontSize: 13,
                    }}
                  >
                    Not right now
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p style={{
                  fontFamily: 'Georgia, serif',
                  color: '#3D2410',
                  fontSize: 'clamp(11px, 1.8vw, 15px)',
                  lineHeight: 1.75,
                  margin: 0,
                  animation: 'fade-in 0.25s ease-in',
                }}>
                  {lines[currentIndex]}
                </p>
                {!isLast && (
                  <div style={{
                    textAlign: 'right', marginTop: 10,
                    color: '#C4956A', fontSize: 12,
                    fontFamily: 'Georgia, serif',
                    fontStyle: 'italic',
                    opacity: 0.8,
                    animation: 'blink 1.2s ease-in-out infinite',
                  }}>
                    click to continue ›
                  </div>
                )}
                {isLast && (
                  <div style={{
                    textAlign: 'right', marginTop: 10,
                    color: '#C4956A', fontSize: 12,
                    fontFamily: 'Georgia, serif',
                    fontStyle: 'italic',
                    opacity: 0.8,
                    animation: 'blink 1.2s ease-in-out infinite',
                  }}>
                    click to continue ›
                  </div>
                )}
              </>
            )}
          </div>

          {/* Progress dots */}
          {phase !== 'drink_prompt' && lines.length > 1 && (
            <div style={{
              padding: '0 20px 12px',
              display: 'flex', gap: 4, justifyContent: 'center',
            }}>
              {lines.map((_, i) => (
                <div key={i} style={{
                  width: i === currentIndex ? 16 : 6,
                  height: 6, borderRadius: 3,
                  background: i === currentIndex ? '#C4956A' : '#E8D0B0',
                  transition: 'all 0.3s ease',
                }} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
