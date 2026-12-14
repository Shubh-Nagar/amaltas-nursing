import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import { CONTACT, SITE_NAME, SOCIAL } from '../../config/site';
import { FOOTER_COLUMNS } from '../../data/navigation';
import SocialIcon from '../ui/SocialIcon';

function FooterLink({ link }) {
  if (link.to)
    return (
      <Link className="flink" to={link.to}>
        {link.label}
      </Link>
    );
  return (
    <a className="flink" href={link.href}>
      {link.label}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-white border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 pt-14 pb-8">
        <div className="grid lg:grid-cols-[1.1fr_2.4fr] gap-12 pb-12 border-b border-white/10">
          <div>
            <div className="bg-white rounded-2xl p-3 inline-block mb-5">
              <img src={logo} alt={SITE_NAME} className="h-12 w-auto object-contain" loading="lazy" />
            </div>
            <ul className="space-y-2 text-sm text-white/65">
              <li>
                <a href={`tel:${CONTACT.phonePrimary}`} className="flink">
                  {CONTACT.phoneDisplay}
                </a>
              </li>
              {CONTACT.emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className="flink">
                    {email}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-6">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-full border border-white/20 hover:bg-gold hover:text-forest hover:border-gold transition"
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="font-display font-bold text-gold text-lg mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/45">
          <div>© All right reserved 2026</div>
        </div>
      </div>
    </footer>
  );
}
