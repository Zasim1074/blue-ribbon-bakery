export default function SocialIcon({ name }) {
  return (
    <span className={`social-icon social-icon-${name}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {name === "instagram" ? <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.8" r="1" fill="currentColor" stroke="none"/></> : <><path d="M20.5 11.8a8.5 8.5 0 0 1-12.4 7.5L3.5 20.5l1.2-4.4a8.5 8.5 0 1 1 15.8-4.3Z"/><path d="M8.8 8.1c.3-.3.7-.2.9.2l.7 1.4c.1.3 0 .5-.3.8l-.4.4c.5 1 1.3 1.8 2.3 2.3l.5-.5c.2-.2.5-.3.8-.1l1.3.6c.4.2.5.6.3.9-.4.6-1 1-1.7 1-2.9-.3-5.6-3-5.9-5.8 0-.5.5-1 .7-1.2Z"/></>}
      </svg>
    </span>
  );
}
