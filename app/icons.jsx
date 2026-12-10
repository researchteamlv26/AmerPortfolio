export const Mail = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3zm2 2v.5l7 4.5 7-4.5V7zm14 2.8-7 4.5-7-4.5V17h14z" /></svg>
);

export const GitHub = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" /></svg>
);

export const LinkedIn = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zm6 0h2.9v1.7c.4-.8 1.4-1.9 3.3-1.9 3.4 0 3.8 2.2 3.8 5.1V21h-3v-6.2c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21H9z" /></svg>
);

export const ThemeIcon = ({ name }) => {
  if (name === "plant")
    return (
      <svg viewBox="0 0 52 52" aria-hidden="true">
        <rect width="52" height="52" rx="12" fill="#eef3fa" />
        <path d="M8 40h36" stroke="#1f4e8c" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M8 44c6-3 10 3 16 0s10 3 20 0" stroke="#7aa6dd" strokeWidth="2" fill="none" />
        <path d="M26 40V16" stroke="#1f4e8c" strokeWidth="2.5" />
        <path d="M26 30c-6 0-10-4-11-10 6 0 10 4 11 10zm0-6c6 0 10-4 11-10-6 0-10 4-11 10z" fill="#1f4e8c" />
        <circle cx="26" cy="13" r="3" fill="#7aa6dd" />
      </svg>
    );
  if (name === "lang")
    return (
      <svg viewBox="0 0 52 52" aria-hidden="true">
        <rect width="52" height="52" rx="12" fill="#eef3fa" />
        <path d="M10 12h32a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H22l-8 7v-7h-4a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="#1f4e8c" />
        <text x="26" y="29" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff" fontFamily="sans-serif">অ  a</text>
      </svg>
    );
  return (
    <svg viewBox="0 0 52 52" aria-hidden="true">
      <rect width="52" height="52" rx="12" fill="#eef3fa" />
      <path d="M26 8l15 6v10c0 10-6.5 17-15 20-8.5-3-15-10-15-20V14z" fill="#1f4e8c" />
      <circle cx="20" cy="22" r="2.5" fill="#fff" />
      <circle cx="32" cy="22" r="2.5" fill="#fff" />
      <circle cx="26" cy="32" r="2.5" fill="#fff" />
      <path d="M20 22l6 10 6-10z" stroke="#fff" strokeWidth="1.5" fill="none" />
    </svg>
  );
};
