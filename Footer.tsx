export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-faint sm:flex-row">
        <span>© {year} NanoSpark AI Studio. All spots generated, none stock.</span>
        <div className="flex gap-6">
          <a href="#top" className="transition-colors hover:text-ink">
            Back to top
          </a>
          <a href="mailto:hello@nanospark.studio" className="transition-colors hover:text-ink">
            hello@nanospark.studio
          </a>
        </div>
      </div>
    </footer>
  );
}
