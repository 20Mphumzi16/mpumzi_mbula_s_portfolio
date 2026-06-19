export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-muted-foreground">
          {'<'}dev{' />'} &mdash; Built with intention
        </p>
        <p className="font-mono text-xs text-muted-foreground">
          Designed & engineered from scratch
        </p>
      </div>
    </footer>
  )
}
