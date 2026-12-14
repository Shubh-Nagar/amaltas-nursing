import PageHero from '../components/ui/PageHero';
import SafeImg from '../components/ui/SafeImg';
import { asset } from '../config/site';
import { GALLERY, PHOTO_GALLERY } from '../data/media';
import { usePageTitle } from '../hooks/usePageTitle';

export default function GalleryPage() {
  usePageTitle('Photo Gallery');
  return (
    <>
      <PageHero image="images/photogallery/2.jpg" title="Photo Gallery" />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-forest">Campus &amp; Labs</h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {GALLERY.map((g) => (
              <a
                key={g.image}
                href={asset(g.image)}
                target="_blank"
                rel="noopener noreferrer"
                className="img-zoom group relative block rounded-2xl overflow-hidden aspect-[4/3] imgbox"
              >
                <SafeImg src={asset(g.image)} alt={g.title} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-900/90 to-transparent p-4 pt-10">
                  <h3 className="text-white font-semibold text-sm">{g.title}</h3>
                </div>
              </a>
            ))}
          </div>
          <div className="text-center mt-16 mb-10">
            <h2 className="font-display text-3xl font-bold text-forest">Campus Life</h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PHOTO_GALLERY.map((path, i) => (
              <a
                key={path}
                href={asset(path)}
                target="_blank"
                rel="noopener noreferrer"
                className="img-zoom block rounded-2xl overflow-hidden aspect-[4/3] imgbox"
              >
                <SafeImg
                  src={asset(path)}
                  alt={`Campus life photo ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
