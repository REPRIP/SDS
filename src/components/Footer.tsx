export function Footer() {
  return (
    <footer className="border-t" style={{ padding: '40px 24px', borderColor: '#EDECEB' }}>
      <div className="container flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5E8B7E" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          <span className="fh font-semibold text-sm c-slate">System Design Simplified</span>
        </div>
        <div className="text-xs c-muted">Think Like the Engineer On Call.</div>
      </div>
    </footer>
  );
}
