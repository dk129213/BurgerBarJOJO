export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg px-3 py-4">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-1 md:flex-row">
        <span className="font-body text-xs text-text-muted">
          © {new Date().getFullYear()} Burger Bar JOJO · Ul. U Pilama 1, Dubrovnik
        </span>
        <a
          href="tel:+38520425632"
          className="font-body text-xs text-text-muted transition-colors hover:text-accent"
        >
          +385 20 425 632
        </a>
      </div>
    </footer>
  );
}
