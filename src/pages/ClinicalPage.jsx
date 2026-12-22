import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import { usePageTitle } from '../hooks/usePageTitle';

export default function ClinicalPage() {
  usePageTitle('Clinical Zone');
  return (
    <>
      <PageHero
        image="images/Amaltas%20Nursing%20Clinical.jpg"
        title="Clinical Zone"
        parent={{ label: 'Infrastructure', to: '/facilities' }}
      />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-forest text-white rounded-3xl p-8 sm:p-10 mb-12 shadow-sm">
            <h2 className="font-display text-2xl font-bold mb-4">Parent Hospital</h2>
            <p className="text-white/85 leading-relaxed">
              Amaltas Institute of Nursing Sciences is having Amaltas Hospital as its parent hospital, which is a{' '}
              <strong>1500+ bedded</strong> super specialty hospital with advanced robotic technology available in
              various modular operation theaters. There are dedicated units for advanced treatments such as
              cardiovascular surgery, cancer care, neurosurgery, and organ transplants. High-end diagnostic tools like
              MRI machines, CT scanners, robotic surgical systems, and other cutting-edge technologies for precise
              diagnostics and minimally invasive surgeries. Leading specialists, consultants, and multidisciplinary
              teams offer care for complex conditions that require advanced expertise. Critical care units with 24/7
              monitoring and immediate intervention for seriously ill patients. Individualized treatment based on the
              patient’s specific health needs and conditions.
            </p>
          </div>
          <SectionHeading title="OPD Departments & Facilities" />
          <div className="bg-white rounded-3xl p-3 border border-forest/8 shadow-sm overflow-x-auto mb-12">
            <table className="w-full text-sm">
              <thead className="bg-forest text-white">
                <tr>
                  <th className="px-5 py-4 text-left">S.No.</th>
                  <th className="px-5 py-4 text-left">Department</th>
                  <th className="px-5 py-4 text-left">Facilities</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3">1</td>
                  <td className="px-5 py-3 font-medium text-forest">Medicine Male / Female</td>
                  <td className="px-5 py-3 text-slate">E.C.G., T.M.T., ECHO, Injection Room, Demonstration Room</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3">2</td>
                  <td className="px-5 py-3 font-medium text-forest">Surgery</td>
                  <td className="px-5 py-3 text-slate">Minor OT, Dressing Room (Male / Female)</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3">3</td>
                  <td className="px-5 py-3 font-medium text-forest">Orthopedics</td>
                  <td className="px-5 py-3 text-slate">
                    Plaster Applying &amp; Cutting Room, Examination Room, Minor OT, Infective Patients OT
                  </td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3">4</td>
                  <td className="px-5 py-3 font-medium text-forest">Ophthalmology</td>
                  <td className="px-5 py-3 text-slate">
                    Refraction Room, Dark Room, Dressing Room, Minor Procedure Room
                  </td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3">5</td>
                  <td className="px-5 py-3 font-medium text-forest">ENT</td>
                  <td className="px-5 py-3 text-slate">
                    Audiometry (AC &amp; Sound Proof), Minor OT, Dressing Room, Speech Therapy
                  </td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3">6</td>
                  <td className="px-5 py-3 font-medium text-forest">Pediatrics</td>
                  <td className="px-5 py-3 text-slate">
                    Breast Feeding, Counseling Room, Child Welfare Clinic, Child Play Zone, Immunization Room, Child
                    Rehabilitate Clinic, Demonstration Room
                  </td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3">7</td>
                  <td className="px-5 py-3 font-medium text-forest">Obstetrics &amp; Gynaecology</td>
                  <td className="px-5 py-3 text-slate">
                    Examination Room, Observation Room, Antenatal Clinic, Postnatal Clinic, Sterility Clinic, Family
                    Welfare Clinic, Cancer Detection Clinic
                  </td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3">8</td>
                  <td className="px-5 py-3 font-medium text-forest">Skin OPD</td>
                  <td className="px-5 py-3 text-slate">Minor OT, Procedure Room (NB, UVB &amp; Excimer)</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3">9</td>
                  <td className="px-5 py-3 font-medium text-forest">TB Chest OPD</td>
                  <td className="px-5 py-3 text-slate">Demonstration Room, PFT Room</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3">10</td>
                  <td className="px-5 py-3 font-medium text-forest">Psychiatric OPD</td>
                  <td className="px-5 py-3 text-slate">
                    Tobacco Cessation Center, Demonstration Room, Counseling Room
                  </td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3">11</td>
                  <td className="px-5 py-3 font-medium text-forest">Dental OPD</td>
                  <td className="px-5 py-3 text-slate">
                    Minor Procedure Room (Tooth Removal, Root Canal, Extraction, Simple Filling, Dental Prosthetics)
                  </td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3">12</td>
                  <td className="px-5 py-3 font-medium text-forest">Super Specialty OPD</td>
                  <td className="px-5 py-3 text-slate">
                    Oncology &amp; Onco Surgery, Neurology &amp; Neuro Surgery, Urology, Cardiology &amp; CTVS,
                    Nephrology, Burn and Plastic Surgery, IVF, Pediatric Surgery
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <SectionHeading title="Ward Bed Strength" />
          <div className="bg-white rounded-3xl p-3 border border-forest/8 shadow-sm overflow-x-auto mb-12">
            <table className="w-full text-sm">
              <thead className="bg-forest text-white">
                <tr>
                  <th className="px-5 py-4 text-left">Department</th>
                  <th className="px-5 py-4 text-left">Ward</th>
                  <th className="px-5 py-4 text-left">Beds</th>
                  <th className="px-5 py-4 text-left">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">Medicine</td>
                  <td className="px-5 py-3 text-slate">Male 150 / Female 90</td>
                  <td className="px-5 py-3">240</td>
                  <td className="px-5 py-3">240</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">Surgery General</td>
                  <td className="px-5 py-3 text-slate">Male-I &amp; II 150 / Female 90</td>
                  <td className="px-5 py-3">240</td>
                  <td className="px-5 py-3">240</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">Orthopedic</td>
                  <td className="px-5 py-3 text-slate">Male 120 / Female 80</td>
                  <td className="px-5 py-3">200</td>
                  <td className="px-5 py-3">200</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">OBS &amp; GYNE</td>
                  <td className="px-5 py-3 text-slate">GYNE 80 / OBS 120</td>
                  <td className="px-5 py-3">200</td>
                  <td className="px-5 py-3">200</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">ENT</td>
                  <td className="px-5 py-3 text-slate">Male 30 / Female 30</td>
                  <td className="px-5 py-3">60</td>
                  <td className="px-5 py-3">60</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">Ophthalmology</td>
                  <td className="px-5 py-3 text-slate">Male 30 / Female 30</td>
                  <td className="px-5 py-3">60</td>
                  <td className="px-5 py-3">60</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">Paediatrics</td>
                  <td className="px-5 py-3 text-slate">—</td>
                  <td className="px-5 py-3">170</td>
                  <td className="px-5 py-3">170</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">Skin &amp; VD</td>
                  <td className="px-5 py-3 text-slate">Male 40 / Female 20</td>
                  <td className="px-5 py-3">60</td>
                  <td className="px-5 py-3">60</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">Emergency Medicine</td>
                  <td className="px-5 py-3 text-slate">Common Ward</td>
                  <td className="px-5 py-3">80</td>
                  <td className="px-5 py-3">80</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">TB &amp; Chest</td>
                  <td className="px-5 py-3 text-slate">Male 30 / Female 30</td>
                  <td className="px-5 py-3">60</td>
                  <td className="px-5 py-3">60</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">Psychiatric</td>
                  <td className="px-5 py-3 text-slate">Male 20 / Female 40</td>
                  <td className="px-5 py-3">60</td>
                  <td className="px-5 py-3">60</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">Cardiology</td>
                  <td className="px-5 py-3 text-slate">Male 15 / Female 15</td>
                  <td className="px-5 py-3">30</td>
                  <td className="px-5 py-3">30</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">Nephrology</td>
                  <td className="px-5 py-3 text-slate">Male 15 / Female 15</td>
                  <td className="px-5 py-3">30</td>
                  <td className="px-5 py-3">30</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">Neuro Surgery</td>
                  <td className="px-5 py-3 text-slate">Male 15 / Female 15</td>
                  <td className="px-5 py-3">30</td>
                  <td className="px-5 py-3">30</td>
                </tr>
                <tr className="border-b border-forest/5 hover:bg-ivory transition">
                  <td className="px-5 py-3 font-medium text-forest">Urology</td>
                  <td className="px-5 py-3 text-slate">Male 15 / Female 15</td>
                  <td className="px-5 py-3">30</td>
                  <td className="px-5 py-3">30</td>
                </tr>
              </tbody>
            </table>
          </div>
          <SectionHeading title="OT Complex (Modular & Well Equipped)" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            <div className="bg-white rounded-2xl p-5 border border-forest/8 border-l-4 border-l-forest-600 shadow-sm">
              <div className="font-bold text-forest">Surgery OT &amp; ENT</div>
              <div className="text-2xl font-display text-gold mt-1">05</div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-forest/8 border-l-4 border-l-gold shadow-sm">
              <div className="font-bold text-forest">Ophthalmology</div>
              <div className="text-2xl font-display text-gold mt-1">02</div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-forest/8 border-l-4 border-l-forest-600 shadow-sm">
              <div className="font-bold text-forest">Obstetrics &amp; Gynaecology</div>
              <div className="text-2xl font-display text-gold mt-1">03</div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-forest/8 border-l-4 border-l-gold shadow-sm">
              <div className="font-bold text-forest">Orthopedics (Robotics)</div>
              <div className="text-2xl font-display text-gold mt-1">03</div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-forest/8 border-l-4 border-l-forest-600 shadow-sm">
              <div className="font-bold text-forest">Cardiothoracic (CTVS)</div>
              <div className="text-2xl font-display text-gold mt-1">01</div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-forest/8 border-l-4 border-l-gold shadow-sm">
              <div className="font-bold text-forest">Neuro Surgery</div>
              <div className="text-2xl font-display text-gold mt-1">01</div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-forest/8 border-l-4 border-l-forest-600 shadow-sm">
              <div className="font-bold text-forest">Urology</div>
              <div className="text-2xl font-display text-gold mt-1">01</div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-forest/8 border-l-4 border-l-gold shadow-sm">
              <div className="font-bold text-forest">Plastic Surgery</div>
              <div className="text-2xl font-display text-gold mt-1">01</div>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-forest/8 border-l-4 border-l-forest-600 shadow-sm">
              <div className="font-bold text-forest">Emergency</div>
              <div className="text-2xl font-display text-gold mt-1">01</div>
            </div>
          </div>
          <p className="text-center text-slate mb-8">
            <strong>Total OT:</strong> 18 Modular Operation Theaters. All Operation Theaters are Modular &amp; well
            equipped.
          </p>
          <div className="bg-ivory-paper rounded-3xl p-8 sm:p-10">
            <h3 className="font-display text-2xl font-bold text-forest mb-4">Mental Health &amp; Community Practice</h3>
            <p className="text-slate leading-relaxed mb-4">
              A facility of mental health is available in the parent hospital itself. The hospital has{' '}
              <strong>80 Bedded psychiatric beds</strong> providing inpatient, outpatient services, therapy sessions,
              group therapy, and medication clinics. Psychiatrists provide evaluations, diagnosis, and prescribe
              medications for conditions like depression, anxiety, schizophrenia, bipolar disorder, etc. Nurses and
              medical professionals monitor physical health, especially if there’s a co-occurring physical condition or
              if medications have side effects, and support patients who need to develop life skills, cope with
              challenges, and work toward reintegration into society.
            </p>
            <p className="text-slate leading-relaxed">
              The medical college of Amaltas University has adopted a{' '}
              <strong>Rural Health Center in Arniya (Sonkatch)</strong> &amp;{' '}
              <strong>Urban Health Center at Singawada, Dewas</strong>. The college has affiliation from both centers
              for community practice of Nursing students.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
