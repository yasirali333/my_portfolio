/**
 * Ambient animated gradient blobs used behind hero/section content.
 * Purely decorative — aria-hidden.
 */
export default function BackgroundBlobs({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="absolute top-[-10%] left-[-5%] w-[420px] h-[420px] bg-primary/30 rounded-full blur-[110px] animate-blob" />
      <div className="absolute top-[20%] right-[-10%] w-[480px] h-[480px] bg-secondary/25 rounded-full blur-[120px] animate-blob [animation-delay:3s]" />
      <div className="absolute bottom-[-15%] left-[30%] w-[400px] h-[400px] bg-accent/20 rounded-full blur-[110px] animate-blob [animation-delay:6s]" />
    </div>
  );
}
