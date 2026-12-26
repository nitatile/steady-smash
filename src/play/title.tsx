export function TitleArt() {
  return <svg viewBox="0 0 320 260" role="img" aria-label="">
    <defs>
      <linearGradient id="slate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c5a4d" /><stop offset="1" stopColor="#173a32" /></linearGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7d98a" /><stop offset=".55" stopColor="#e0aa45" /><stop offset="1" stopColor="#b9822c" /></linearGradient>
      <radialGradient id="chalklight" r="70%"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
    </defs>
    <rect x="22" y="14" width="276" height="200" rx="12" fill="#6b4423" />
    <rect x="30" y="22" width="260" height="184" rx="7" fill="url(#slate)" />
    <rect x="30" y="22" width="260" height="184" rx="7" fill="url(#chalklight)" />
    <g fill="none" stroke="#fff4d9" strokeOpacity=".3" strokeWidth="2.4" strokeLinecap="round">
      <path d="M48 48c20-6 32 4 52-2s34-4 50 0" /><path d="M48 66c24-4 40 4 60 0" />
    </g>
    {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={"translate(" + (50 + i * 40) + " 92)"}>
      <rect x="2" y="3" width="34" height="22" rx="2" fill="#000" opacity=".3" />
      <rect width="34" height="22" rx="2" fill={["#fff6dd", "#fdebb8", "#e4f2ea"][i % 3]} />
      <path d="M3 8h22M3 13h16" stroke="#2c4d78" strokeOpacity=".4" strokeWidth="1.4" />
      <text x="4" y="7" fontSize="6" fontWeight="800" fill="#17324a">{["MTH", "GST", "PHY"][i % 3]}</text>
      <circle cx="26" cy="16" r="4" fill="none" stroke="#d6453c" strokeWidth="1.2" />
    </g>)}
    <path d="M110 190C150 130 210 120 250 150" fill="none" stroke="#fff4d9" strokeOpacity=".55" strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
    <g transform="translate(250 150)">
      <circle r="10" fill="#fff4d9" stroke="#d8c9a2" strokeWidth="1.5" />
      <path d="M-6-4l7-4 3 7-7 5zM2 2l6-2-1 6z" fill="#e7d9b5" />
      <circle cx="-3" cy="-4" r="2.6" fill="#fff" opacity=".7" />
    </g>
    <g transform="translate(110 188)">
      <rect x="-70" y="2" width="140" height="18" rx="5" fill="#000" opacity=".3" />
      <rect x="-70" y="-4" width="140" height="18" rx="5" fill="url(#wood)" />
      <rect x="-70" y="-4" width="16" height="18" rx="5" fill="var(--signal)" /><rect x="54" y="-4" width="16" height="18" rx="5" fill="var(--signal)" />
      <path d="M-46 -4v6M-38 -4v9M-30 -4v6M-22 -4v6M-14 -4v6M-6 -4v9M2 -4v6M10 -4v6M18 -4v6M26 -4v6M34 -4v9M42 -4v6" stroke="#5a3410" strokeWidth="1.5" />
    </g>
    <rect x="22" y="214" width="276" height="14" rx="5" fill="#8a5a2c" />
    <rect x="60" y="208" width="30" height="6" rx="3" fill="#fff4d9" /><rect x="236" y="204" width="34" height="12" rx="3" fill="#3a2a22" /><rect x="236" y="204" width="34" height="6" rx="3" fill="#d9a441" />
  </svg>;
}
