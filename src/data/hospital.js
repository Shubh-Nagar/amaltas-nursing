/** Teaching hospital data from the old site's academic_hospital_facilities.asp. Image paths are on the image host. */

export const OPD_FACILITIES = [
  ['Medicine (Male / Female)', 'E.C.G., T.M.T., ECHO, Injection Room, Demonstration Room'],
  ['Surgery (Male / Female), 2 Surgery Dressing Rooms', 'Minor OT, Dressing Room'],
  [
    'Orthopedics (Male / Female), Plaster Room',
    'Plaster Applying & Cutting Room, Examination Room, Minor OT, Infective Patients OT',
  ],
  ['Ophthalmology', 'Refraction Room, Dark Room, Dressing Room, Minor Procedure Room'],
  ['ENT (Ear, Nose, Throat)', 'Audiometry (AC & Sound Proof), Minor OT, Dressing Room, Speech Therapy'],
  [
    'Pediatrics',
    'Breast Feeding & Counseling Room, Child Welfare Clinic, Child Play Zone, Immunization Room, Child Rehabilitation Clinic, Demonstration Room',
  ],
  [
    'Obstetrics & Gynaecology',
    'Examination Room, Observation Room, Antenatal Clinic, Postnatal Clinic, Sterility Clinic, Family Welfare Clinic, Cancer Detection Clinic',
  ],
  ['Skin OPD', 'Minor OT, Procedure Room (NB, UVB & Excimer)'],
  ['TB Chest OPD', 'Demonstration Room, PFT Room'],
  ['Psychiatric OPD', 'Tobacco Cessation Center, Demonstration Room, Counseling Room'],
  [
    'Dental OPD',
    'Minor Procedure Room (Tooth Removal, Root Canal, Tooth Extraction, Simple Filling, Dental Prosthetics)',
  ],
  [
    'Super Specialty OPD',
    'Oncology & Onco Surgery, Neurology & Neuro Surgery, Urology, Cardiology & CTVS, Nephrology, Burn and Plastic Surgery, IVF, Pediatric Surgery',
  ],
];

// [department, wards with beds, total]
export const WARDS = [
  ['Medicine', 'Male 150 • Female 90', '240'],
  ['Surgery General', 'Male-I & Male-II 150 • Female 90', '240'],
  ['Orthopedic', 'Male 120 • Female 80', '200'],
  ['OBS & GYNE', 'GYNE 80 • OBS 120', '200'],
  ['ENT', 'Male 30 • Female 30', '60'],
  ['Ophthalmology', 'Male 30 • Female 30', '60'],
  ['Paediatrics', '—', '170'],
  ['Skin & Venereal Disease', 'Male 40 • Female 20', '60'],
  ['Emergency Medicine', 'Common Ward 40 + 40', '80'],
  ['Tuberculosis & Chest', 'Male 30 • Female 30', '60'],
  ['Psychiatric', 'Male 20 • Female 40', '60'],
  ['Cardiology', 'Male 15 • Female 15', '30'],
  ['Nephrology', 'Male 15 • Female 15', '30'],
  ['Neuro Surgery', 'Male 15 • Female 15', '30'],
  ['Urology', 'Male 15 • Female 15', '30'],
];

export const WARD_FACILITIES = [
  'Nursing Station',
  'Examination / treatment room',
  'Pantry',
  'Store room',
  'Duty room',
  'Demonstration room (25 capacity)',
];

export const CASUALTY_BEDS = [
  ['Male ward', '05'],
  ['Female ward (including Obstetrics & Gynaecology)', '05'],
  ['Minor Operation Theatre', '01'],
];

export const ICU_TOTAL_BEDS = 125;

// Intensive care units; the per-unit bed split for the 125 beds is not yet known
export const ICU_UNITS = ['Coronary care unit (ICCU)', 'Medical ICU', 'Surgical ICU', 'P.I.C.U. & N.I.C.U.'];

export const OT_COMPLEX = [
  ['Surgery OT & ENT', '05'],
  ['Ophthalmology', '02'],
  ['Obstetrics & Gynaecology', '03'],
  ['Orthopedics (Robotics)', '03'],
  ['Cardiothoracic (CTVS)', '01'],
  ['Neuro Surgery', '01'],
  ['Urology', '01'],
  ['Plastic Surgery', '01'],
  ['Emergency', '01'],
  ['Total', '18'],
];

export const HOSPITAL_PHOTOS = {
  opd: ['images/opd1.jpg', 'images/opd2.jpg', 'images/opd3.jpg'],
  indoor: ['images/indoor1.jpg', 'images/indoor2.jpg', 'images/indoor3.jpg'],
  casualty: ['images/casuality.jpg'],
  icu: ['images/intensive.jpg', 'images/intensive1.jpg'],
  ot: ['images/ot1.jpg', 'images/ot2.jpg'],
};
