const shapes = [
  { type: 'circle', size: 60, x: 10, y: 20, delay: 0, duration: 7, color: 'border-primary/20' },
  { type: 'square', size: 40, x: 85, y: 30, delay: 1, duration: 9, color: 'border-accent/20' },
  { type: 'triangle', size: 50, x: 75, y: 70, delay: 2, duration: 8, color: 'border-primary-light/15' },
  { type: 'circle', size: 30, x: 20, y: 80, delay: 0.5, duration: 6, color: 'border-accent/15' },
  { type: 'square', size: 45, x: 50, y: 15, delay: 3, duration: 10, color: 'border-primary/15' },
  { type: 'circle', size: 25, x: 90, y: 55, delay: 1.5, duration: 7, color: 'border-accent/20' },
  { type: 'square', size: 35, x: 30, y: 60, delay: 2.5, duration: 8.5, color: 'border-primary-light/15' },
  { type: 'circle', size: 50, x: 60, y: 85, delay: 0.8, duration: 9, color: 'border-primary/10' },
]

export default function FloatingShapes() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {shapes.map((s, i) => {
        const rotate = s.type === 'square' ? 45 : 0

        return (
          <div
            key={i}
            className="absolute animate-float-slow"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          >
            <div
              className={`
                ${s.type === 'circle' ? 'rounded-full' : ''}
                ${s.type === 'square' ? 'rounded-lg' : ''}
                ${s.type === 'triangle' ? 'clip-triangle' : ''}
                border ${s.color}
                bg-white/[0.02]
                backdrop-blur-[2px]
              `}
              style={{
                width: s.size,
                height: s.size,
                transform: `rotate(${rotate}deg)`,
              }}
            />
          </div>
        )
      })}

      {/* Floating orbs */}
      <div
        className="absolute top-1/4 left-1/3 w-72 h-72 rounded-full bg-primary/5 blur-[100px] animate-float-slow"
        style={{ animationDuration: '15s' }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-accent/5 blur-[120px] animate-float-slow"
        style={{ animationDuration: '18s', animationDelay: '-5s' }}
      />
      <div
        className="absolute top-2/3 left-1/5 w-48 h-48 rounded-full bg-primary-light/5 blur-[80px] animate-float-slow"
        style={{ animationDuration: '12s', animationDelay: '-3s' }}
      />
    </div>
  )
}
