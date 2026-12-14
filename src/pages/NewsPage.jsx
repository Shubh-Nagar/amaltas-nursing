import PageHero from '../components/ui/PageHero';
import SafeImg from '../components/ui/SafeImg';
import { asset } from '../config/site';
import { NEWS_CLIPPINGS, NEWS_VIDEO_ID } from '../data/media';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NewsPage() {
  usePageTitle('News - Press Release');
  return (
    <>
      <PageHero image="activities/nurses_day/2.jpeg" title="News - Press Release" />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-12 aspect-video rounded-3xl overflow-hidden shadow-lg bg-forest-900">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${NEWS_VIDEO_ID}`}
              title="Amaltas Institute of Nursing Sciences: news video"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
            {NEWS_CLIPPINGS.map((path, i) => (
              <a
                key={path}
                href={asset(path)}
                target="_blank"
                rel="noopener noreferrer"
                className="img-zoom block break-inside-avoid mb-5 rounded-2xl overflow-hidden bg-white border border-forest/10 shadow-sm lift"
              >
                <SafeImg
                  hideParent
                  src={asset(path)}
                  alt={`News - Press Release ${i + 1}`}
                  loading="lazy"
                  className="w-full h-auto block"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
