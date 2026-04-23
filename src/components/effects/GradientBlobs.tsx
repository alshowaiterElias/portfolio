'use client';

export default function GradientBlobs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Top-right gold blob */}
      <div
        className="gradient-blob"
        style={{
          width: '600px',
          height: '600px',
          top: '-200px',
          right: '-200px',
          background: 'radial-gradient(circle, var(--accent-glow-strong) 0%, transparent 70%)',
          animationDelay: '0s',
        }}
      />
      {/* Bottom-left accent blob */}
      <div
        className="gradient-blob"
        style={{
          width: '500px',
          height: '500px',
          bottom: '10%',
          left: '-150px',
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
          animationDelay: '-7s',
        }}
      />
      {/* Center subtle blob */}
      <div
        className="gradient-blob"
        style={{
          width: '400px',
          height: '400px',
          top: '40%',
          right: '20%',
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
          animationDelay: '-14s',
          opacity: 0.2,
        }}
      />
    </div>
  );
}
