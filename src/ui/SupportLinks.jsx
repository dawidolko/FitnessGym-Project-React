/*
 * Footer support block: a lead line, two equal donation choices (GitHub
 * Sponsors, Buy Coffee) and the "Install app" button. public/pwa.js owns
 * the install state on <html data-pwa>, so this component stays static and
 * the stylesheet decides when the button shows.
 */
import "./SupportLinks.css";

const defaultText = {
  lead: "Like it? Support development",
  install: "Install app",
  newTab: "(opens in a new tab)",
  hint: "On iPhone or iPad, tap Share, then Add to Home Screen.",
};
const sponsorsUrl = "https://github.com/sponsors/dawidolko";
const coffeeUrl = "https://buycoffee.to/dawidolko";

function GitHubMark() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}

function Heart() {
  return (
    <svg className="sk-heart" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M7.655 14.916v-.001h-.002l-.006-.003-.018-.01a22.066 22.066 0 0 1-3.744-2.584C2.045 10.731 0 8.35 0 5.5 0 2.836 2.086 1 4.25 1 5.797 1 7.153 1.802 8 3.02 8.847 1.802 10.203 1 11.75 1 13.914 1 16 2.836 16 5.5c0 2.85-2.044 5.231-3.886 6.818a22.094 22.094 0 0 1-3.433 2.414 7.152 7.152 0 0 1-.31.17l-.018.01-.008.004a.75.75 0 0 1-.69 0Z" />
    </svg>
  );
}

function Cup() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2v2M14 2v2M6 2v2" />
      <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
    </svg>
  );
}

function Download() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 15V3M7 10l5 5 5-5" />
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    </svg>
  );
}

export default function SupportLinks({ id = "sk-support", install = true, lead, text = defaultText }) {
  const t = text;
  return (
    <section className="sk-support" aria-labelledby={`${id}-lead`}>
      <p className="sk-support__lead" id={`${id}-lead`}>{lead || t.lead}</p>
      <div className="sk-support__actions">
        <a className="sk-btn" href={sponsorsUrl} target="_blank" rel="noopener noreferrer">
          <GitHubMark />
          <span>GitHub Sponsors</span>
          <Heart />
          <span className="sk-sr">{t.newTab}</span>
        </a>
        <a className="sk-btn" href={coffeeUrl} target="_blank" rel="noopener noreferrer">
          <Cup />
          <span>Buy Coffee</span>
          <span className="sk-sr">{t.newTab}</span>
        </a>
        {install && (
          <button type="button" className="sk-btn sk-install" data-pwa-install="" aria-controls={`${id}-hint`}>
            <Download />
            <span>{t.install}</span>
          </button>
        )}
      </div>
      {install && (
        <p className="sk-hint" id={`${id}-hint`} data-pwa-hint="" hidden>
          {t.hint}
        </p>
      )}
    </section>
  );
}
