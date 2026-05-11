import { LiveStudent } from '../game/types';

interface Props {
  student: LiveStudent;
  friendshipLevel: number;
  onClick: (instanceId: string) => void;
  isDialogOpen: boolean;
}

function HeartRow({ level }: { level: number }) {
  return (
    <div style={{ display: 'flex', gap: 1, justifyContent: 'center', marginTop: 2 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} style={{ fontSize: 8, color: i < level ? '#E86A5A' : '#D4B8A8', lineHeight: 1 }}>
          {i < level ? '♥' : '♡'}
        </span>
      ))}
    </div>
  );
}

export default function StudentNPC({ student, friendshipLevel, onClick, isDialogOpen }: Props) {
  const isClickable = student.state === 'queueing' || student.state === 'ordering' || student.state === 'seated';
  const isWalking = student.state === 'entering' || student.state === 'leaving';

  const handleClick = () => {
    if (isClickable) onClick(student.instanceId);
  };

  return (
    <div
      className={`student-npc${isWalking ? ' student-walking' : ''}${isDialogOpen ? ' student-active' : ''}`}
      style={{
        position: 'absolute',
        left: `${student.position.x}%`,
        top: `${student.position.y}%`,
        transform: 'translate(-50%, -50%)',
        cursor: isClickable ? 'pointer' : 'default',
        zIndex: isDialogOpen ? 50 : 10,
        transition: isWalking ? 'none' : 'left 0.1s, top 0.1s',
        userSelect: 'none',
      }}
      onClick={handleClick}
    >
      {/* Hover glow for clickable */}
      {isClickable && !isDialogOpen && (
        <div style={{
          position: 'absolute', inset: -6,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,200,100,0.25) 0%, transparent 70%)',
          pointerEvents: 'none',
          animation: 'pulse-glow 2s ease-in-out infinite',
        }} />
      )}

      {/* Name tag */}
      <div style={{
        textAlign: 'center',
        fontSize: 'clamp(7px, 1vw, 10px)',
        fontFamily: 'Georgia, serif',
        color: '#4A2E1A',
        fontWeight: 600,
        marginBottom: 2,
        whiteSpace: 'nowrap',
        textShadow: '0 1px 2px rgba(255,255,255,0.8)',
      }}>
        {student.name.split(' ')[0]}
      </div>

      {/* Character sprite */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Hair */}
        <div style={{
          width: 26, height: 12,
          borderRadius: '50% 50% 0 0',
          background: student.hairColor,
          zIndex: 2, position: 'relative',
          marginBottom: -4,
          boxShadow: '0 -1px 0 rgba(0,0,0,0.2)',
        }} />

        {/* Head */}
        <div style={{
          width: 26, height: 26,
          borderRadius: '50%',
          background: student.faceColor,
          border: '1.5px solid rgba(0,0,0,0.1)',
          position: 'relative',
          boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
          zIndex: 3,
        }}>
          {/* Eyes */}
          <div style={{
            position: 'absolute', top: 9, left: 5,
            width: 4, height: 4, borderRadius: '50%',
            background: '#2C1810',
          }} />
          <div style={{
            position: 'absolute', top: 9, right: 5,
            width: 4, height: 4, borderRadius: '50%',
            background: '#2C1810',
          }} />
          {/* Smile */}
          <div style={{
            position: 'absolute', bottom: 5, left: '50%',
            transform: 'translateX(-50%)',
            width: 11, height: 5,
            borderRadius: '0 0 8px 8px',
            border: '1.5px solid #2C1810',
            borderTop: 'none',
          }} />
          {/* Blush */}
          <div style={{
            position: 'absolute', top: 12, left: 2,
            width: 5, height: 3, borderRadius: '50%',
            background: 'rgba(255,150,130,0.4)',
          }} />
          <div style={{
            position: 'absolute', top: 12, right: 2,
            width: 5, height: 3, borderRadius: '50%',
            background: 'rgba(255,150,130,0.4)',
          }} />
        </div>

        {/* Body */}
        <div style={{
          width: 22, height: 26,
          borderRadius: '4px 4px 2px 2px',
          background: student.clothesColor,
          marginTop: 1,
          boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
          position: 'relative',
          zIndex: 2,
        }}>
          {/* Collar */}
          <div style={{
            position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
            width: 8, height: 6,
            borderRadius: '0 0 4px 4px',
            background: 'rgba(255,255,255,0.25)',
          }} />
        </div>

        {/* Legs */}
        <div style={{ display: 'flex', gap: 4, marginTop: 1 }}>
          <div style={{
            width: 8, height: student.state === 'seated' ? 10 : 14,
            background: '#8B6A5A',
            borderRadius: '0 0 3px 3px',
            transition: 'height 0.3s',
          }} />
          <div style={{
            width: 8, height: student.state === 'seated' ? 10 : 14,
            background: '#8B6A5A',
            borderRadius: '0 0 3px 3px',
            transition: 'height 0.3s',
          }} />
        </div>
      </div>

      {/* Friendship hearts */}
      <HeartRow level={friendshipLevel} />

      {/* Click hint bubble */}
      {isClickable && !isDialogOpen && (
        <div style={{
          position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)',
          background: 'rgba(255,245,220,0.95)',
          border: '1px solid #C4956A',
          borderRadius: 8, padding: '1px 5px',
          fontSize: 8,
          color: '#6B4423',
          whiteSpace: 'nowrap',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          fontFamily: 'Georgia, serif',
          animation: 'float-hint 2.5s ease-in-out infinite',
        }}>
          click to chat
        </div>
      )}
    </div>
  );
}
