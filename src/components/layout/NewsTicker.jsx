import { ADMISSION_PORTAL, TICKER_TEXT } from '../../config/site';

/** Scrolling admission notice (text duplicated so the CSS marquee loops seamlessly). */
export default function NewsTicker() {
  return (
    <a
      href={ADMISSION_PORTAL}
      target="_blank"
      rel="noopener noreferrer"
      className="ticker block bg-gold text-forest py-2.5 overflow-hidden"
    >
      <div className="marquee whitespace-nowrap flex text-sm font-semibold">
        <span className="pr-16">{TICKER_TEXT}</span>
        <span className="pr-16" aria-hidden="true">
          {TICKER_TEXT}
        </span>
      </div>
    </a>
  );
}
