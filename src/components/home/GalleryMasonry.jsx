import { asset } from '../../config/site';
import { HOME_GALLERY } from '../../data/media';
import SafeImg from '../ui/SafeImg';

export default function GalleryMasonry() {
  return (
    <section id="gallery" className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12 rv">
          <div className="text-forest-600 font-semibold text-xs tracking-[.25em] uppercase mb-2">Inside Amaltas</div>
          <h2 className="font-display text-3xl lg:text-5xl font-bold text-forest">Photo Gallery</h2>
        </div>
        <div className="columns-2 lg:columns-4 gap-4 [&>a]:mb-4">
          {HOME_GALLERY.map((g) => (
            <a
              key={g.image}
              href={asset(g.image)}
              target="_blank"
              rel="noopener noreferrer"
              className={`rv img-zoom group relative block break-inside-avoid rounded-2xl overflow-hidden ${g.aspect} imgbox`}
            >
              <SafeImg src={asset(g.image)} alt={g.title} loading="lazy" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-forest-900/0 group-hover:bg-forest-900/50 transition flex items-end p-4">
                <h3 className="text-white font-semibold text-sm translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition">
                  {g.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
