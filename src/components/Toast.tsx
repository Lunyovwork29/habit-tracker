export function Toast({ message }: { message: string | null }) {
  if (!message) return null

  return (
    <div
      className="pointer-events-none fixed bottom-6 left-1/2 z-50 rounded-full border border-[var(--line)] bg-[var(--card2)] px-4 py-2.5 text-sm text-[var(--fg)] shadow-[0_20px_44px_-18px_rgba(0,0,0,0.8)]"
      style={{ animation: 'toast-in-out 1.5s ease forwards' }}
    >
      {message}
    </div>
  )
}
