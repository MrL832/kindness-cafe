import { DRINKS } from '../game/drinks';
import { DrinkType } from '../game/types';

interface Props {
  onSelect: (drink: DrinkType) => void;
  onClose: () => void;
}

export default function DrinkMenu({ onSelect, onClose }: Props) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 300,
      background: 'rgba(60,30,10,0.45)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      backdropFilter: 'blur(3px)',
      animation: 'fade-in 0.2s ease',
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #FFF8EE 0%, #FFF0D8 100%)',
        border: '2px solid #C4956A',
        borderRadius: 20,
        boxShadow: '0 16px 48px rgba(80,40,10,0.3)',
        padding: '24px 28px',
        maxWidth: 480, width: '90%',
        animation: 'slide-up 0.3s ease-out',
      }}>
        {/* Title */}
        <div style={{
          textAlign: 'center', marginBottom: 6,
          fontFamily: 'Georgia, serif',
          fontSize: 'clamp(14px, 2.2vw, 18px)',
          fontWeight: 'bold', color: '#4A2410',
        }}>
          Choose a drink to offer
        </div>
        <div style={{
          textAlign: 'center', marginBottom: 20,
          fontFamily: 'Georgia, serif',
          fontSize: 'clamp(10px, 1.4vw, 12px)',
          color: '#8B6A5A', fontStyle: 'italic',
        }}>
          Listen to what they've shared — the right drink might mean everything
        </div>

        {/* Drink grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 10,
          marginBottom: 16,
        }}>
          {DRINKS.map((drink) => (
            <button
              key={drink.id}
              onClick={() => onSelect(drink.id)}
              style={{
                background: 'white',
                border: '1.5px solid #D4B898',
                borderRadius: 12,
                padding: '12px 14px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s ease',
                display: 'flex', alignItems: 'center', gap: 10,
                boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#C4956A';
                e.currentTarget.style.background = '#FFF5E8';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(180,100,50,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#D4B898';
                e.currentTarget.style.background = 'white';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.06)';
              }}
            >
              {/* Color swatch */}
              <div style={{
                width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                background: drink.color,
                border: '2px solid rgba(0,0,0,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16,
              }}>
                {drink.emoji}
              </div>
              <div>
                <div style={{
                  fontFamily: 'Georgia, serif',
                  fontWeight: 'bold',
                  fontSize: 'clamp(10px, 1.5vw, 13px)',
                  color: '#3D2410',
                  marginBottom: 2,
                }}>
                  {drink.name}
                </div>
                <div style={{
                  fontSize: 'clamp(8px, 1.1vw, 10px)',
                  color: '#8B6A5A',
                  fontFamily: 'Georgia, serif',
                  fontStyle: 'italic',
                  lineHeight: 1.3,
                }}>
                  {drink.description}
                </div>
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          style={{
            width: '100%', background: 'transparent',
            border: '1.5px solid #C4956A', color: '#8B5E3C',
            borderRadius: 12, padding: '10px',
            cursor: 'pointer', fontFamily: 'Georgia, serif',
            fontSize: 13, transition: 'all 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = '#FFF0D8')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
        >
          Maybe another time
        </button>
      </div>
    </div>
  );
}
