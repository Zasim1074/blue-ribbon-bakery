const icons = {
  cake: <><path d="M4 11h16v9H4zM3 20h18M4 14c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2M12 8v3M10 6c0-1 2-3 2-3s2 2 2 3a2 2 0 0 1-4 0Z" /></>,
  pastry: <><path d="M3 19h18M5 18 7 9h10l2 9M8 9a4 4 0 0 1 8 0M7 13h10M10 5l1-2M14 5l-1-2" /></>,
  bread: <><path d="M5 18V11a4 4 0 0 1 2-7c2-2 5-1 5 0 2-1 5-1 6 1a4 4 0 0 1 1 6v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2ZM8 15h8" /></>,
  sparkle: <><path d="M12 2c0 5-2 8-7 10 5 1 7 4 7 10 0-6 2-9 7-10-5-2-7-5-7-10ZM5 3v4M3 5h4M19 17v4M17 19h4" /></>,
};

export default function CollectionIcon({ name }) {
  return <svg className="collection-icon" viewBox="0 0 24 24" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}
