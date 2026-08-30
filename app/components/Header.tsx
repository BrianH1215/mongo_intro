const navLinks = [
  { label: "首頁", href: "#top" },
  { label: "水果介紹", href: "#fruits" },
  { label: "關於本站", href: "#about" },
];

export default function Header() {
  return (
    <header id="top" className="sticky top-0 z-10 px-6 py-4 sm:px-12">
      <nav className="glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-6 py-3">
        <span className="text-lg font-semibold tracking-wide">🍒 台灣水果誌</span>
        <div className="hidden items-center gap-6 text-sm font-medium text-white/85 sm:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="#fruits"
          className="rounded-full bg-white/25 px-4 py-1.5 text-sm font-medium transition hover:bg-white/40"
        >
          看看有哪些水果
        </a>
      </nav>
    </header>
  );
}
