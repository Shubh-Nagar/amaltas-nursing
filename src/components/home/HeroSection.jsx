import { Link } from 'react-router-dom';
import heroImage from '../../assets/hero-hospital.jpeg';

export default function HeroSection() {
  return (
    <section id="home" data-hero className="relative bg-forest text-white overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Amaltas Nursing College and Amaltas Hospital building"
          data-parallax
          className="hero-bg w-full h-full object-cover object-[center_30%]"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900/90 via-forest-900/60 to-forest-900/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/50 via-transparent to-transparent" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 pt-20 pb-44 lg:pt-28 lg:pb-52">
        <div className="hero-stagger max-w-2xl">
          <div className="w-14 h-1 bg-gold rounded mb-6" />
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-6">
            Welcome to Amaltas Institute of Nursing Sciences
          </h1>
          <p className="text-white/85 leading-relaxed mb-4">
            Amaltas institute of Nursing sciences Banger was started in the year of 2016 with the foresight and vision
            of our Honorable Chairperson Shree Suresh Singh Bhadoriya to prepare professional Nurses in order to improve
            standard of Nursing services through quality education. Keeping in this view the Amaltas institute of
            Nursing sciences continually strive to maintain quality environment which is conducive for effective
            learning.
          </p>
          <p className="text-white/85 leading-relaxed mb-8">
            The college has been accredited and approved to Amaltas University Banger Dewas, M.P., Indian Nursing
            Council New Delhi, Madhya Pradesh Nurses Registration Council Bhopal M.P. and U.G.C.
          </p>
          <Link to="/detail_institution" className="gold-btn inline-block px-8 py-3.5 rounded-full font-bold">
            View More
          </Link>
        </div>
      </div>
    </section>
  );
}
