import { Link } from 'react-router-dom';
import { asset } from '../../config/site';
import SafeImg from './SafeImg';

/**
 * Green page banner with breadcrumb, used at the top of every inner page.
 * `parent` ({ label, to }) adds a middle breadcrumb level, e.g. Home / Infrastructure / Clinical Zone.
 * `image` (a path on the image host) is shown behind a green overlay; if it fails to load the plain banner remains.
 */
export default function PageHero({ title, crumb = title, parent, image }) {
  return (
    <section data-hero className="bg-forest text-white relative overflow-hidden">
      {image && (
        <>
          <SafeImg src={asset(image)} data-parallax className="hero-bg absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-900/95 via-forest/85 to-forest/60" />
        </>
      )}
      <div className="absolute -top-24 -right-16 w-96 h-96 bg-gold/15 rounded-full blur-3xl" />
      <div className="hero-stagger max-w-7xl mx-auto px-4 py-14 lg:py-20 relative">
        <nav aria-label="Breadcrumb" className="text-sm text-white/60 mb-4">
          <Link to="/" className="hover:text-gold">
            Home
          </Link>{' '}
          <span className="mx-2">/</span>{' '}
          {parent && (
            <>
              <Link to={parent.to} className="hover:text-gold">
                {parent.label}
              </Link>{' '}
              <span className="mx-2">/</span>{' '}
            </>
          )}
          <span className="text-gold">{crumb}</span>
        </nav>
        <h1 className="font-display text-4xl lg:text-5xl font-bold">{title}</h1>
        <div className="w-16 h-1 bg-gold rounded mt-5" />
      </div>
    </section>
  );
}
