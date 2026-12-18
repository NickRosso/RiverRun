const symbols = {
  heart: <path d="M20.5 5.3a5.6 5.6 0 0 0-8 .1l-.5.6-.5-.6a5.6 5.6 0 0 0-8-.1c-2.2 2.3-2.1 5.7.1 8L12 21l8.4-7.7c2.2-2.3 2.3-5.7.1-8Z" />,
  arrow: <path d="M4 12h16m-7-7 7 7-7 7" />,
  external: <path d="M5 19 19 5M6 5h13v13" />,
  pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></>,
  paw: (
    <g fill="currentColor" stroke="none">
      <ellipse cx="8.2" cy="5.9" rx="2.45" ry="3.45" transform="rotate(-12 8 6)" />
      <ellipse cx="15.8" cy="5.9" rx="2.45" ry="3.45" transform="rotate(12 16 6)" />
      <ellipse cx="3.5" cy="11.5" rx="2.2" ry="3.1" transform="rotate(-27 3.5 11.5)" />
      <ellipse cx="20.5" cy="11.5" rx="2.2" ry="3.1" transform="rotate(27 20.5 11.5)" />
      <path d="M5 18c0-2.4 2-3.6 3.2-5.5C10 9.6 14 9.6 15.8 12.5 17 14.4 19 15.6 19 18c0 2.7-2.2 4-4.5 3.2a8 8 0 0 0-5 0C7.2 22 5 20.7 5 18Z"/>
    </g>
  ),
  home: <><path d="m2 11 10-9 10 9M4.5 9v12h15V9"/><path d="M12 17.5 8.9 14c-1.7-2.4 1.5-4.4 3.1-2 1.6-2.4 4.8-.4 3.1 2Z"/></>,
  gift: <><path d="M2 9h20v4H2zm2 4v8h16v-8m-8-4v12M12 9c-2-8-9-7-7-2 1 2 4 2 7 2Zm0 0c2-8 9-7 7-2-1 2-4 2-7 2Z"/></>,
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      {symbols[name]}
    </svg>
  );
}
