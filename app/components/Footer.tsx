const quickLinks = [
  { label: "首頁", href: "#top" },
  { label: "水果介紹", href: "#fruits" },
];

const socialLinks = [
  { label: "Facebook", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
];

export default function Footer() {
  return (
    <footer id="about" className="px-6 pb-8 sm:px-12">
      <div className="glass mx-auto max-w-5xl rounded-2xl px-8 py-8">
        <div className="grid grid-cols-1 gap-8 text-sm text-white/85 sm:grid-cols-3">
          <div>
            <h4 className="mb-3 text-base font-semibold text-white">關於本站</h4>
            <p className="leading-relaxed text-white/80">
              台灣水果誌致力於介紹台灣四季盛產的在地水果，
              讓更多人認識這片土地孕育出的甜美滋味。
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-base font-semibold text-white">快速連結</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-base font-semibold text-white">社群連結</h4>
            <ul className="space-y-2">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-white/25 pt-4 text-center text-xs text-white/70">
          © {new Date().getFullYear()} 台灣水果誌．一起品嚐台灣的甜蜜滋味
        </div>
      </div>
    </footer>
  );
}
