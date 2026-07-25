export default function AuroraBackground({ variant = 'full' }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Aurora gradient wash */}
      <div className="absolute inset-0 bg-aurora-gradient" />

      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 60% 60% at 50% 30%, black, transparent)',
        }}
      />

      {/* Floating blobs */}
      <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] bg-primary/30 rounded-full blur-[110px] animate-blob" />
      <div className="absolute top-1/3 -right-32 w-[26rem] h-[26rem] bg-accent/20 rounded-full blur-[110px] animate-blob" style={{ animationDelay: '3s' }} />
      {variant === 'full' && (
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-secondary/25 rounded-full blur-[110px] animate-blob" style={{ animationDelay: '6s' }} />
      )}
    </div>
  )
}
