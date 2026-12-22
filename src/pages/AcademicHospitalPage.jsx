import { Link } from 'react-router-dom';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import DataTable from '../components/ui/DataTable';
import SafeImg from '../components/ui/SafeImg';
import { asset } from '../config/site';
import {
  CASUALTY_BEDS,
  HOSPITAL_PHOTOS,
  ICU_TOTAL_BEDS,
  ICU_UNITS,
  OPD_FACILITIES,
  OT_COMPLEX,
  WARD_FACILITIES,
  WARDS,
} from '../data/hospital';
import { usePageTitle } from '../hooks/usePageTitle';

/** A row of hospital photos; each opens full size in a new tab. */
function PhotoRow({ photos, label }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6">
      {photos.map((src, i) => (
        <a
          key={src}
          href={asset(src)}
          target="_blank"
          rel="noopener noreferrer"
          className="imgbox aspect-[4/3] rounded-2xl overflow-hidden block"
        >
          <SafeImg
            src={asset(src)}
            alt={`${label} photo ${i + 1}`}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </a>
      ))}
    </div>
  );
}

export default function AcademicHospitalPage() {
  usePageTitle('Academic & Hospital Facilities');
  return (
    <>
      <PageHero image="images/ot1.jpg" title="Academic & Hospital Facilities" crumb="Academic & Hospital facilities" />
      <section className="py-16 bg-forest text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-center mb-3">Academic Facilities</h2>
          <div className="w-16 h-1 bg-gold rounded mx-auto mb-10"></div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">🧪</div>
              <div className="text-sm font-medium">Nursing Foundation</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">👶</div>
              <div className="text-sm font-medium">Paediatric Lab</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">🤰</div>
              <div className="text-sm font-medium">OBG Lab</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">🌍</div>
              <div className="text-sm font-medium">Community Health</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">🍎</div>
              <div className="text-sm font-medium">Nutrition Lab</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">📚</div>
              <div className="text-sm font-medium">Library</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">💻</div>
              <div className="text-sm font-medium">Computer / AV Lab</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl py-6 px-3 hover:bg-gold hover:text-forest hover:-translate-y-1 transition duration-300">
              <div className="text-3xl mb-2">🏥</div>
              <div className="text-sm font-medium">Advanced Nursing</div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div id="hospital"></div>
          <SectionHeading
            title="1500+ Bed Teaching Hospital"
            subtitle="World-class medical care and excellent clinical exposure for nursing students"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            <div className="bg-forest rounded-3xl p-7 text-center">
              <div className="font-display text-5xl font-extrabold text-gold">1500+</div>
              <div className="text-sm mt-2 text-white/70">Total Beds</div>
            </div>
            <div className="bg-white border border-forest/8 shadow-sm rounded-3xl p-7 text-center">
              <div className="font-display text-5xl font-extrabold text-forest">18</div>
              <div className="text-sm mt-2 text-slate">Modular OTs</div>
            </div>
            <div className="bg-white border border-forest/8 shadow-sm rounded-3xl p-7 text-center">
              <div className="font-display text-5xl font-extrabold text-forest">{ICU_TOTAL_BEDS}</div>
              <div className="text-sm mt-2 text-slate">ICU Beds</div>
            </div>
            <div className="bg-gold rounded-3xl p-7 text-center">
              <div className="font-display text-5xl font-extrabold text-forest">24×7</div>
              <div className="text-sm mt-2 text-forest/70">Casualty</div>
            </div>
          </div>
          <p className="max-w-4xl mx-auto text-center text-slate leading-relaxed mb-12">
            Amaltas Institute of Medical Sciences, owned by Amaltas Educational Welfare Society, is a 1500+ bedded
            functional hospital having OPD/IPD and casualty services providing world class medical, health care and
            investigation facilities.
          </p>

          <h3 className="font-display text-2xl font-bold text-forest mb-4">Out Patient Services</h3>
          <ul className="grid sm:grid-cols-3 gap-3 text-sm mb-6">
            <li className="bg-ivory rounded-xl px-4 py-3">
              Separate OPD registration area with computerized registration counters
            </li>
            <li className="bg-ivory rounded-xl px-4 py-3">Spacious, well equipped OPDs of all the specialties</li>
            <li className="bg-gold/30 rounded-xl px-4 py-3 font-semibold text-forest">
              OPD timing: 09:00 am to 04:00 pm
            </li>
          </ul>
          <DataTable head={['Department', 'Facilities in OPD']} rows={OPD_FACILITIES} />
          <PhotoRow photos={HOSPITAL_PHOTOS.opd} label="OPD" />

          <h3 className="font-display text-2xl font-bold text-forest mt-14 mb-4">Indoor Patient Services</h3>
          <DataTable head={['Department', 'Beds per Ward', 'Total Beds']} rows={WARDS} />
          <div className="mt-6 bg-white rounded-3xl p-6 border border-forest/8">
            <div className="font-semibold text-forest mb-3">Facilities in the wards of each department:</div>
            <div className="flex flex-wrap gap-2">
              {WARD_FACILITIES.map((w) => (
                <span key={w} className="px-3 py-1.5 rounded-full bg-ivory text-sm text-slate">
                  {w}
                </span>
              ))}
            </div>
          </div>
          <PhotoRow photos={HOSPITAL_PHOTOS.indoor} label="Indoor ward" />

          <div className="grid lg:grid-cols-2 gap-8 mt-14">
            <div>
              <h3 className="font-display text-2xl font-bold text-forest mb-4">Casualty Services</h3>
              <p className="text-slate leading-relaxed mb-4">
                An independent ward of casualty (emergency department) is available in the hospital. The casualty
                services are under the control of the C.M.O. The casualty department has the following beds:
              </p>
              <DataTable head={['Department', 'Beds']} rows={CASUALTY_BEDS} />
              <p className="text-slate leading-relaxed mt-4">
                The casualty department is fully equipped with necessary equipment, emergency medicine and resuscitation
                equipment for dealing with all types of emergencies.
              </p>
              <PhotoRow photos={HOSPITAL_PHOTOS.casualty} label="Casualty" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-forest mb-4">Intensive Care Unit</h3>
              <p className="text-slate leading-relaxed mb-4">
                The hospital has a total of {ICU_TOTAL_BEDS} intensive care beds which are distributed in various
                departments:
              </p>
              <div className="flex flex-wrap gap-2">
                {ICU_UNITS.map((unit) => (
                  <span
                    key={unit}
                    className="px-4 py-2 rounded-full bg-white border border-forest/10 text-sm font-medium text-forest"
                  >
                    {unit}
                  </span>
                ))}
              </div>
              <p className="text-slate leading-relaxed mt-4">
                All the intensive care beds are fully equipped with multipara monitors, central oxygen / suction / air
                arrangement and critical care equipment like ventilators, defibrillators, blood gas analyzer, ECG
                machine, pulse oximeter, ABG, AC, Mobile X-Ray and ultrasound machines and all emergency medicines. The
                intensive care units are under the control of highly qualified specialists, trained nurses and
                paramedical staff.
              </p>
              <PhotoRow photos={HOSPITAL_PHOTOS.icu} label="Intensive care unit" />
            </div>
          </div>

          <h3 className="font-display text-2xl font-bold text-forest mt-14 mb-4">Operation Theatre Complex</h3>
          <DataTable head={['OT Complex Facility', 'Number']} rows={OT_COMPLEX} />
          <p className="text-slate mt-4">
            <strong>Note:</strong> All Operation Theaters are Modular &amp; well equipped.
          </p>
          <PhotoRow photos={HOSPITAL_PHOTOS.ot} label="Operation theatre" />

          <div className="mt-12 bg-forest text-white rounded-3xl p-7 text-center font-display text-xl font-bold">
            CT Scan and Dialysis Facilities available
          </div>
        </div>
      </section>
      <section className="py-12 bg-ivory-paper">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="Clinical Training" />
          <div className="text-center">
            <Link className="green-btn inline-block px-8 py-3.5 rounded-full font-semibold" to="/clinical">
              Clinical Zone
            </Link>{' '}
            <Link
              className="inline-block px-8 py-3.5 rounded-full font-semibold border-2 border-forest/20 hover:border-forest-600 transition ml-2"
              to="/facilities"
            >
              All Facilities
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
