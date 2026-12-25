function Brazil() {
  return (
    <svg viewBox="0 0 28 20" aria-hidden="true">
      <rect width="28" height="20" fill="#009739" />
      <path d="M14 2.4 25.2 10 14 17.6 2.8 10Z" fill="#fedd00" />
      <circle cx="14" cy="10" r="4.4" fill="#012169" />
      <path d="M9.8 8.8a10.5 10.5 0 0 1 8.3 2.9" fill="none" stroke="#fff" strokeWidth="1" />
    </svg>
  );
}

function UnitedStates() {
  const stripe = 20 / 13;
  return (
    <svg viewBox="0 0 28 20" aria-hidden="true">
      <rect width="28" height="20" fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} y={i * 2 * stripe} width="28" height={stripe} fill="#b31942" />
      ))}
      <rect width="12.5" height={stripe * 7} fill="#0a3161" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={2 + (i % 4) * 2.85} cy={2.1 + Math.floor(i / 4) * 3.3} r="0.65" fill="#fff" />
      ))}
    </svg>
  );
}

const languages = [
  { lang: "en", code: "EN", name: "English", href: "/", Flag: UnitedStates },
  { lang: "pt-BR", code: "PT", name: "Português", href: "/pt", Flag: Brazil },
];

export function LanguageSwitch({ current, label }: { current: string; label: string }) {
  return (
    <div className="languages" role="group" aria-label={label}>
      {languages.map(({ lang, code, name, href, Flag }) => (
        <a
          key={lang} href={href} lang={lang} hrefLang={lang} title={name} aria-label={name}
          aria-current={lang === current ? "page" : undefined}
        >
          <Flag />
          <span>{code}</span>
        </a>
      ))}
    </div>
  );
}
