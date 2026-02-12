export function Footer() {
  const persianYear = 1404
  return (
    <footer className="mt-auto border-t border-theme-border bg-background-card py-4 text-center text-sm text-foreground-muted transition-colors duration-theme">
      <p>© {persianYear} — Demo Project</p>
      <p className="mt-1">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          github.com
        </a>
      </p>
    </footer>
  )
}
