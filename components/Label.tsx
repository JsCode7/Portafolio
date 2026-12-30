export default function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="eyebrow">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path fill="currentColor" d="M7 0h2v4h2v2h2v1h3v2h-3v1h-2v2H9v4H7v-4H5v-2H3V9H0V7h3V6h2V4h2z" />
      </svg>
      {children}
    </span>
  );
}
