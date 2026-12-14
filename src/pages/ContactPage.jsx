import PageHero from '../components/ui/PageHero';
import { useEnquirySubmit } from '../hooks/useEnquirySubmit';
import { usePageTitle } from '../hooks/usePageTitle';

export default function ContactPage() {
  usePageTitle('Contact Us');
  const handleSubmit = useEnquirySubmit('Thank you! We will get back to you soon.');

  return (
    <>
      <PageHero image="images/photogallery/1.jpg" title="Contact Us" />
      <section id="nursing" className="py-20 bg-forest text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gold text-forest flex items-center justify-center flex-shrink-0 text-lg">
                  📍
                </div>
                <div>
                  <div className="font-semibold">Campus Address</div>
                  <div className="text-white/70 text-sm mt-1">
                    Amaltas University, Gram Bangar,
                    <br />
                    Dewas – Ujjain Highway, Dewas (M.P.) 455001
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gold text-forest flex items-center justify-center flex-shrink-0 text-lg">
                  📞
                </div>
                <div>
                  <div className="font-semibold">Phone</div>
                  <div className="text-white/70 text-sm mt-1">+91-7880154601, 7880154602</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gold text-forest flex items-center justify-center flex-shrink-0 text-lg">
                  ✉️
                </div>
                <div>
                  <div className="font-semibold">Email</div>
                  <div className="text-white/70 text-sm mt-1">
                    nursing@amaltasgroup.co.in
                    <br />
                    ainsmp@gmail.com
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gold text-forest flex items-center justify-center flex-shrink-0 text-lg">
                  👤
                </div>
                <div>
                  <div className="font-semibold">Principal</div>
                  <div className="text-white/70 text-sm mt-1">
                    <a href="mailto:nursingprincipal@amaltasgroup.co.in" className="hover:text-gold">
                      nursingprincipal@amaltasgroup.co.in
                    </a>{' '}
                    • +91 7880154601
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gold text-forest flex items-center justify-center flex-shrink-0 text-lg">
                  👤
                </div>
                <div>
                  <div className="font-semibold">Contact Person</div>
                  <div className="text-white/70 text-sm mt-1">Mr. Amit Singh – +91-9111435005</div>
                </div>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Amaltas+University+Bangar+Dewas"
                target="_blank"
                className="gold-btn inline-block px-7 py-3 rounded-full font-bold text-sm"
                rel="noopener noreferrer"
              >
                Get Directions →
              </a>
              <iframe
                title="Map: Amaltas Hospital & Medical College, Dewas"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.981117334903!2d75.97162921428244!3d23.02446552203659!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396374403e555555%3A0xbb515b17db0c3f77!2sAmaltas%20Hospital%20%26%20Medical%20College%20(AIMS)!5e0!3m2!1sen!2sin!4v1570611737806!5m2!1sen!2sin"
                className="w-full h-64 rounded-3xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="bg-white/10 backdrop-blur rounded-3xl p-6 border border-white/15 mt-4">
                <h3 className="font-display font-bold mb-4 text-gold text-lg">Recognition &amp; Affiliation</h3>
                <ul className="space-y-2.5 text-sm text-white/85">
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full"></span> Amaltas University, Dewas
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full"></span> Indian Nursing Council, New Delhi
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full"></span> MPNRC, Bhopal
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-gold rounded-full"></span> University Grants Commission (UGC)
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl text-forest-800">
              <h2 className="font-display text-2xl font-bold mb-6">Send a Message</h2>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  className="w-full px-5 py-4 rounded-2xl border border-forest/15 bg-ivory focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white transition"
                />
                <input
                  type="tel"
                  required
                  placeholder="Mobile *"
                  className="w-full px-5 py-4 rounded-2xl border border-forest/15 bg-ivory focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white transition"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-5 py-4 rounded-2xl border border-forest/15 bg-ivory focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white transition"
                />
                <textarea
                  rows="4"
                  required
                  placeholder="Message *"
                  className="w-full px-5 py-4 rounded-2xl border border-forest/15 bg-ivory focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white transition"
                ></textarea>
                <button type="submit" className="w-full green-btn py-4 rounded-2xl font-semibold">
                  Send Message →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
