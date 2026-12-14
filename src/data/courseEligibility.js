/**
 * Full eligibility criteria (as per INC) and required documents for each course, from the old site's courses.asp.
 * Keyed by the section id on the Courses page. Each block has an optional heading, then `items` (bullets)
 * and/or `text` (paragraphs).
 */

const PG_DOCS_COMMON = [
  'Passport size attested photographs (10), Registration Certificate from State Nursing Council, 10th certificate / Birth certificate.',
  'Domicile certificate and Caste certificate.',
  'Income Certificate (if applicable).',
  'T.C. from the institution last attended. (Original)',
];

const UG_DOCS = [
  'Application form and self addressed stamped envelope size 23×30 cm.',
  'Attested copy of S.S.L.C (10th) examination mark-sheet.',
  'Attested copy of Senior Secondary Certificate (10+2) or equivalent examination mark-sheet. In case result is not declared, the mark sheet has to be produced at the time of interview.',
  'Passport size attested photographs (10).',
  'If ST/SC/OBC, attested certificate of the same.',
  'Migration Certificate (Original).',
  'Income Certificate (if applicable).',
  'Domicile certificate.',
  'Identification Aadhaar Card / PAN Card.',
  'T.C. from the institution last attended. (Original)',
  'Gap Certificate.',
  'Embassy Certificate from NRI students.',
  'Medical fitness certificate from Medical Practitioners.',
];

const FOREIGN_NATIONALS =
  'The entry qualification equivalency i.e., 12th standard will be obtained by Association of Indian Universities, New Delhi.';

const DISABILITY_COMMITTEE =
  'Note: A committee to be formed consisting of a medical officer authorized by the medical board of the State government and a nursing expert in the panel, which may decide whether the candidates have the disability of loco-motor to the tune of 40% to 50%.';

export const COURSE_ELIGIBILITY = {
  phd: {
    eligibility: [{ text: ['As per UGC and INC guidelines.'] }],
  },
  msc: {
    eligibility: [
      {
        items: [
          'The candidate should be a Registered Nurse and Registered Midwife or equivalent with any State Nursing Registration Council.',
          'The minimum education requirement shall be the passing of: B.Sc. Nursing / B.Sc. Hons. Nursing / Post Basic B.Sc. Nursing with minimum of 55% aggregate marks.',
          'The candidate should have undergone B.Sc. Nursing / B.Sc. Hons. Nursing / Post Basic B.Sc. Nursing.',
          'Minimum one year of work experience after Basic B.Sc. Nursing.',
          'Minimum one year of work experience prior or after Post Basic B.Sc. Nursing.',
        ],
      },
    ],
    documents: [
      'Application form and self addressed stamped envelope size 23×30 cm.',
      'Attested copy of Senior Secondary Certificate (10+2) or equivalent examination mark-sheet.',
      'Attested copy of B.Sc. Nursing Examination mark sheet and degree certificate.',
      ...PG_DOCS_COMMON,
      'Migration Certificate (Original).',
      'Identification Aadhaar card and PAN Card.',
      'Medical Fitness Certificate from Practitioner.',
      '10 Photo passport size.',
    ],
  },
  pbsc: {
    eligibility: [
      {
        items: [
          'Passed the Higher Secondary or Senior Secondary or Intermediate or 10+2 or an equivalent examination recognized by the university for this purpose. Those who have done 10+1 in or before 1986 will be eligible for admission.',
          'Obtained a certificate in General Nursing and Midwifery and registered as R.N.R.M. with the State Nurses Registration Council. A male nurse, trained before the implementation of the new integrated course, besides being registered as a nurse with State Nurses Registration Council, shall produce evidence of training approved by Indian Nursing Council for a similar duration in lieu of midwifery in any one of the following areas:',
        ],
      },
      {
        sub: true,
        items: [
          'O.T. Techniques',
          'Ophthalmic Nursing',
          'Leprosy Nursing',
          'TB Nursing',
          'Psychiatric Nursing',
          'Neurological and Neuro surgical Nursing',
          'Community Health Nursing',
          'Cancer Nursing',
          'Orthopedic Nursing',
        ],
      },
      {
        items: [
          'Colour blind candidates are eligible provided that colour corrective contact lens and spectacles are worn by such candidates.',
          'Candidate shall be medically fit.',
          'Married candidates are also eligible for admission.',
          'Students shall be admitted once in a year.',
        ],
      },
    ],
    documents: [
      'Application form and self addressed stamped envelope size 23×30 cm.',
      'Attested copy of Senior Secondary Certificate (10+2) or equivalent examination mark-sheet.',
      'Attested copy of G.N.M. Examination mark sheet and Diploma certificate.',
      ...PG_DOCS_COMMON,
      'Identification Aadhaar card and PAN Card.',
      'Medical Fitness Certificate from Practitioner.',
      '10 Photo passport size.',
    ],
  },
  bsc: {
    eligibility: [
      {
        items: [
          'Candidates with Science who have passed the qualifying 12th Standard examination (10+2) and must have obtained a minimum of 45% marks in Physics, Chemistry and Biology taken together and passed in English individually.',
          'The minimum age for admission shall be 17 years on 31st December of the year in which admission is sought. The maximum age limit for admission shall be 35 years. Candidate shall be medically fit.',
          'Married candidates are also eligible for admission.',
          'Students shall be admitted once in a year.',
          'Selection of candidates should be based on the merit of the entrance examination. The entrance test (conducted by the University) shall comprise:',
        ],
      },
      {
        table: [
          ['Aptitude for Nursing', '20 marks'],
          ['Physics', '20 marks'],
          ['Chemistry', '20 marks'],
          ['Biology', '20 marks'],
          ['English', '20 marks'],
        ],
        text: ['Minimum qualifying marks for the entrance test shall be 50%.'],
      },
      {
        heading: 'Reservation',
        items: [
          'Admission under the reserved quota shall be subject to the reservation policy and eligibility criteria for SC/ST/OBC/EWS prescribed by the Central Govt. / State Govt. / Union Territory as applicable to the College concerned. In respect of candidates belonging to SC/ST/OBC, the marks obtained in 3 core subjects shall be 40% instead of 45% for General category candidates.',
          '5% Disability reservation to be considered for disabled candidates with a disability of loco-motor to the tune of 40% to 50% of the lower extremity; other eligibility criteria with regard to qualification will be the same as prescribed for General category candidates. The upper age limit shall be relaxed by 5 years for disabled candidates.',
        ],
        text: [
          DISABILITY_COMMITTEE,
          'Note: Reservations shall be applicable within the sanctioned number of the seats.',
        ],
      },
      {
        heading: 'Admission schedule',
        items: [
          'The start of the semester shall be 1st August every year.',
          'No admission after the cut-off date i.e. 30th September will be undertaken. Further, Hall Tickets / Admit Cards shall not be issued to candidates who are admitted after 30th September.',
          'The responsibility of obtaining and verifying the requisite documents for admission lies with the Institution and University.',
        ],
      },
      {
        heading: 'Foreign Nationals',
        text: [
          `${FOREIGN_NATIONALS} Institution, SNRC and University will be responsible to ensure that the qualification and eligibility will be equivalent to what has been prescribed by the Council.`,
        ],
      },
    ],
    documents: UG_DOCS,
  },
  gnm: {
    eligibility: [
      {
        heading: 'Minimum education eligibility criteria for admission to GNM',
        items: [
          '10+2 with English and must have obtained a minimum of 40% at the qualifying examination and English individually from any recognized board. Candidates are also eligible from State Open School recognized by State Government and National Institute of Open School (NIOS) recognized by Central Government. However, Science is preferable.',
          '10+2 with English having 40% of marks in vocational ANM course from a school recognized by Indian Nursing Council.',
          '10+2 with English having 40% of marks in Vocational Stream - Health care Science from a recognized CBSE board/Centre.',
          'Registered ANM with pass mark.',
        ],
      },
      {
        heading: 'For foreign nationals',
        text: [
          `${FOREIGN_NATIONALS} Institution and State Nursing Council will be responsible to ensure that the qualification and eligibility will be equivalent to what has been prescribed as above.`,
        ],
      },
      {
        heading: 'Reservation',
        items: [
          'For disabled candidates: 3% Disability reservation to be considered with a disability of locomotor to the tune of 40% to 50% of the lower extremity; other eligibility criteria with regard to age and qualification will be the same as prescribed for each Nursing Programme.',
          '5% is relaxed for SC/ST candidates.',
          'Any other quotas as per the State Govt. under the reservation policy.',
        ],
        text: [DISABILITY_COMMITTEE, 'Note: Quotas shall be included in the seats sanctioned and not above it.'],
      },
      {
        heading: 'Other conditions',
        items: [
          'Admission of students shall be once in a year.',
          'Students shall be medically fit.',
          'Minimum age for admission will be 17 years (as on 31st December of that year). The upper age limit is 35 years. For ANM / LHV, there is no age bar.',
        ],
      },
    ],
    documents: UG_DOCS,
  },
};
