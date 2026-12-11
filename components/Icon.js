export default function Icon({ name }) {
  const paths = {
    search: (
      <>
        <circle cx="10" cy="10" r="6" />
        <path d="m15 15 5 5" />
      </>
    ),
    heart: <path d="M12 20 3.8 12C-1 6 6 1 12 7c6-6 13-1 8.2 5Z" />,
    bag: (
      <>
        <path d="M4 8h16l1 13H3z" />
        <path d="M8 9V6a4 4 0 0 1 8 0v3" />
      </>
    ),
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
