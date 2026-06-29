export function Icon({ path, size = 24, strokeWidth = 1.7 }: { path: string; size?: number; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

export function UiIcon({ d, size = 18, sw = 2 }: { d: string; size?: number; sw?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export const ARROW = 'M4 12h15M13 6l6 6-6 6';
export const ARROW_SM = 'M5 12h13M12 6l6 6-6 6';
export const BACK = 'M19 12H5M11 6l-6 6 6 6';
export const CHECK = 'M20 6L9 17l-5-5';
export const TREND = 'M3 17l6-6 4 4 8-8M21 7v5M21 7h-5';
export const SEARCH = 'M11 18a7 7 0 100-14 7 7 0 000 18zM20.5 20.5l-3.6-3.6';
export const PLUS = 'M12 5v14M5 12h14';
export const TRASH = 'M4 7h16M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M6 7l1 13a2 2 0 002 2h6a2 2 0 002-2l1-13M10 11v6M14 11v6';
export const SUN = 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19';
export const MOON = 'M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z';
export const MENU = 'M4 7h16M4 12h16M4 17h16';
export const CLOSE = 'M6 6l12 12M18 6L6 18';
export const CHAT = 'M21 11.5a8.5 8.5 0 01-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1121 11.5z';
export const SEND = 'M4 12h15M13 6l6 6-6 6';
export const EMAIL = 'M4 5h16v14H4zM4 7l8 6 8-6';
export const PHONE = 'M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z';
export const PIN = 'M12 21s6-5.3 6-10.5A6 6 0 006 10.5C6 15.7 12 21 12 21zM12 13a2.5 2.5 0 100-5 2.5 2.5 0 000 5z';
export const CLOCK = 'M12 8v4l3 2M12 3a9 9 0 100 18A9 9 0 0012 3z';
