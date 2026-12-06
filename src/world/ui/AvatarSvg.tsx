/** Flat portrait matching the 3D character: glasses, red hoodie, blue headphones. */
export function AvatarSvg({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" fill="#2f7bff" />
      <circle cx="10" cy="10" r="2" fill="#5b97ff" />
      <circle cx="18" cy="10" r="2" fill="#5b97ff" />
      <circle cx="14" cy="17" r="2" fill="#5b97ff" />
      <path d="M8 64c2-14 12-20 24-20s22 6 24 20z" fill="#c0262f" stroke="#0b0d1a" strokeWidth="2" />
      <path d="M26 46l6 6 6-6" fill="none" stroke="#f4efe6" strokeWidth="2" />
      <circle cx="32" cy="30" r="13" fill="#b97a56" stroke="#0b0d1a" strokeWidth="2" />
      <path d="M19 28c0-10 6-14 13-14s14 4 13 13c-4-4-9-6-14-5-5 0-8 2-12 6z" fill="#141218" stroke="#0b0d1a" strokeWidth="2" />
      <circle cx="27" cy="31" r="4.2" fill="none" stroke="#0b0d1a" strokeWidth="2.2" />
      <circle cx="37" cy="31" r="4.2" fill="none" stroke="#0b0d1a" strokeWidth="2.2" />
      <path d="M31 31h2" stroke="#0b0d1a" strokeWidth="2" />
      <path d="M29 38c2 1.5 4 1.5 6 0" fill="none" stroke="#0b0d1a" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M17 30a15 15 0 0 1 30 0" fill="none" stroke="#2f7bff" strokeWidth="3" />
      <rect x="14" y="27" width="6" height="9" rx="2" fill="#2f7bff" stroke="#0b0d1a" strokeWidth="2" />
      <rect x="44" y="27" width="6" height="9" rx="2" fill="#2f7bff" stroke="#0b0d1a" strokeWidth="2" />
    </svg>
  );
}
