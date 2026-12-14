import { CONTACT, SOCIAL, asset } from '../../config/site';
import SocialIcon from '../ui/SocialIcon';

export default function TopBar() {
  return (
    <div className="bg-forest text-white text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap justify-between items-center gap-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a href={`tel:${CONTACT.phonePrimary}`} className="hover:text-gold transition">
            {CONTACT.phoneDisplay}
          </a>
          <a href={`mailto:${CONTACT.emails[0]}`} className="hover:text-gold transition">
            {CONTACT.emails[0]}
          </a>
          <a href={`mailto:${CONTACT.emails[1]}`} className="hover:text-gold transition hidden sm:inline">
            {CONTACT.emails[1]}
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={asset('images/popup.jpeg')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gold hover:underline"
          >
            Admission Open
          </a>
          <a
            href={asset('pdf/Nursing%20Voice%20Journel%20Final.pdf')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold hover:text-gold"
          >
            E-Book
          </a>
          <span className="hidden sm:inline w-px h-4 bg-white/20" />
          {SOCIAL.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className="hover:text-gold transition hidden sm:inline-flex"
            >
              <SocialIcon name={s.icon} className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
