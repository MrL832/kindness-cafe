export default function CafeBackground() {
  return (
    <div className="cafe-bg">
      {/* Sky / Window light at the top */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '22%',
        background: 'linear-gradient(180deg, #FFF0C8 0%, #FFE0A0 100%)',
        borderBottom: '4px solid #C4956A',
      }} />

      {/* Left window */}
      <div style={{
        position: 'absolute', top: '3%', left: '6%',
        width: '10%', height: '14%',
        background: 'linear-gradient(135deg, #FFF5D0 0%, #FFE8A0 100%)',
        border: '3px solid #8B6A4A', borderRadius: 4,
        boxShadow: 'inset 0 0 12px rgba(255,220,100,0.5)',
      }}>
        <div style={{ position: 'absolute', top: '48%', left: 0, right: 0, height: 2, background: '#8B6A4A' }} />
        <div style={{ position: 'absolute', left: '48%', top: 0, bottom: 0, width: 2, background: '#8B6A4A' }} />
      </div>

      {/* Right window */}
      <div style={{
        position: 'absolute', top: '3%', right: '6%',
        width: '10%', height: '14%',
        background: 'linear-gradient(135deg, #FFF5D0 0%, #FFE8A0 100%)',
        border: '3px solid #8B6A4A', borderRadius: 4,
        boxShadow: 'inset 0 0 12px rgba(255,220,100,0.5)',
      }}>
        <div style={{ position: 'absolute', top: '48%', left: 0, right: 0, height: 2, background: '#8B6A4A' }} />
        <div style={{ position: 'absolute', left: '48%', top: 0, bottom: 0, width: 2, background: '#8B6A4A' }} />
      </div>

      {/* Chalkboard menu */}
      <div style={{
        position: 'absolute', top: '1%', left: '50%', transform: 'translateX(-50%)',
        width: '26%', height: '17%',
        background: '#2D4A3E',
        border: '5px solid #8B6A4A', borderRadius: 6,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '4px 8px',
      }}>
        <div style={{ color: '#F0E6C8', fontFamily: 'Georgia, serif', fontSize: 'clamp(7px, 1.2vw, 12px)', fontWeight: 'bold', letterSpacing: 1, marginBottom: 3, opacity: 0.9 }}>
          TODAY'S SPECIALS
        </div>
        {['Chamomile Tea ✦', 'Hot Chocolate ✦', 'Matcha Latte ✦', 'Mint Tea ✦', 'Lemonade ✦'].map((item, i) => (
          <div key={i} style={{ color: '#D4E8C8', fontFamily: 'Georgia, serif', fontSize: 'clamp(5px, 0.9vw, 9px)', opacity: 0.85, lineHeight: 1.5 }}>
            {item}
          </div>
        ))}
      </div>

      {/* Counter / Bar area */}
      <div style={{
        position: 'absolute', top: '20%', left: '15%', right: '15%', height: '10%',
        background: 'linear-gradient(180deg, #A0714A 0%, #8B5E3C 60%, #6B4423 100%)',
        borderRadius: '4px 4px 0 0',
        boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
      }}>
        {/* Counter surface */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '30%',
          background: '#C4956A', borderRadius: '4px 4px 0 0',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
        }} />
        {/* Coffee machine on counter */}
        <div style={{
          position: 'absolute', right: '8%', top: '-50%',
          width: '8%', height: '100%',
          background: '#5A3A2A', borderRadius: 4,
          boxShadow: '2px 2px 4px rgba(0,0,0,0.3)',
        }} />
        <div style={{
          position: 'absolute', left: '8%', top: '-30%',
          width: '5%', height: '70%',
          background: '#7A5A3A', borderRadius: 3,
        }} />
      </div>

      {/* Counter front panel */}
      <div style={{
        position: 'absolute', top: '30%', left: '15%', right: '15%', height: '5%',
        background: '#7A4A2A',
        borderRadius: '0 0 4px 4px',
      }} />

      {/* Entrance door (left) */}
      <div style={{
        position: 'absolute', top: '34%', left: '2%',
        width: '7%', height: '18%',
        background: '#8B5E3C',
        border: '3px solid #6B4423', borderRadius: '6px 6px 0 0',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ width: '60%', height: '80%', background: 'rgba(255,240,200,0.3)', borderRadius: '4px 4px 0 0', border: '1px solid #6B4423' }} />
        <div style={{ position: 'absolute', right: '12%', top: '45%', width: 6, height: 6, borderRadius: '50%', background: '#D4AA70' }} />
      </div>
      <div style={{
        position: 'absolute', top: '32%', left: '0.5%',
        color: '#8B5E3C', fontSize: 'clamp(6px, 0.9vw, 10px)',
        fontFamily: 'Georgia, serif', writingMode: 'vertical-rl',
        opacity: 0.7, letterSpacing: 1,
      }}>
        ← ENTER
      </div>

      {/* Exit door (right) */}
      <div style={{
        position: 'absolute', top: '34%', right: '2%',
        width: '7%', height: '18%',
        background: '#8B5E3C',
        border: '3px solid #6B4423', borderRadius: '6px 6px 0 0',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ width: '60%', height: '80%', background: 'rgba(255,240,200,0.3)', borderRadius: '4px 4px 0 0', border: '1px solid #6B4423' }} />
        <div style={{ position: 'absolute', left: '12%', top: '45%', width: 6, height: 6, borderRadius: '50%', background: '#D4AA70' }} />
      </div>
      <div style={{
        position: 'absolute', top: '32%', right: '0.5%',
        color: '#8B5E3C', fontSize: 'clamp(6px, 0.9vw, 10px)',
        fontFamily: 'Georgia, serif', writingMode: 'vertical-rl',
        opacity: 0.7, letterSpacing: 1,
      }}>
        EXIT →
      </div>

      {/* Floor */}
      <div style={{
        position: 'absolute', top: '35%', left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(180deg, #F0D9BC 0%, #E8CEAC 100%)',
      }}>
        {/* Floor planks */}
        {[38, 51, 64, 77, 90].map((y) => (
          <div key={y} style={{
            position: 'absolute', top: `${y - 35}%`, left: 0, right: 0,
            height: 1, background: 'rgba(180,120,60,0.2)',
          }} />
        ))}
      </div>

      {/* Tables */}
      {[
        { x: 18, y: 62 },
        { x: 42, y: 62 },
        { x: 66, y: 62 },
        { x: 30, y: 76 },
        { x: 55, y: 76 },
        { x: 78, y: 76 },
      ].map((pos, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${pos.x}%`,
          top: `${pos.y}%`,
          transform: 'translate(-50%, -50%)',
        }}>
          {/* Chairs */}
          {[[-18, -14], [18, -14], [-18, 14], [18, 14]].map(([cx, cy], ci) => (
            <div key={ci} style={{
              position: 'absolute',
              left: `calc(50% + ${cx}px)`, top: `calc(50% + ${cy}px)`,
              transform: 'translate(-50%, -50%)',
              width: 20, height: 20,
              background: '#C4956A', borderRadius: '4px 4px 2px 2px',
              border: '2px solid #A07850',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            }} />
          ))}
          {/* Table top */}
          <div style={{
            width: 54, height: 54, borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 35%, #D4A87A, #A07850)',
            border: '3px solid #8B6A4A',
            boxShadow: '0 4px 10px rgba(0,0,0,0.25), inset 0 1px 3px rgba(255,255,255,0.2)',
            position: 'relative', zIndex: 1,
          }}>
            {/* Small vase or decor */}
            {i % 2 === 0 && (
              <div style={{
                position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)',
                fontSize: 10,
              }}>🌸</div>
            )}
          </div>
        </div>
      ))}

      {/* Corner plant (left) */}
      <div style={{
        position: 'absolute', bottom: '5%', left: '2%',
        fontSize: 'clamp(20px, 3vw, 36px)',
      }}>🌿</div>

      {/* Corner plant (right) */}
      <div style={{
        position: 'absolute', bottom: '5%', right: '2%',
        fontSize: 'clamp(20px, 3vw, 36px)',
      }}>🪴</div>

      {/* Warm light overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 0%, rgba(255,200,80,0.12) 0%, rgba(255,160,40,0.04) 60%, transparent 100%)',
        pointerEvents: 'none',
      }} />
    </div>
  );
}
