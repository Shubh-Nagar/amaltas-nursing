/** Header menu. `children` renders as a hover dropdown on desktop. */
export const MAIN_NAV = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    children: [
      { label: 'About the Society', to: '/about' },
      { label: 'Details of Institution', to: '/detail_institution' },
      { label: 'Vision & Mission', to: '/vision-mission' },
      { label: 'Objectives', to: '/objective' },
      { label: 'Chancellor Message', to: '/chancellor' },
      { label: 'Chairman Message', to: '/chairman_msg' },
      { label: 'Principal Message', to: '/principal_msg' },
    ],
  },
  {
    label: 'Infrastructure',
    children: [
      { label: 'Facilities', to: '/facilities' },
      { label: 'Curricular Zone', to: '/curricular' },
      { label: 'Clinical Zone', to: '/clinical' },
      { label: 'Co-Curricular Zone', to: '/co-curricular' },
      { label: 'Hostel', to: '/hostel' },
      { label: 'Academic & Hospital facilities', to: '/academic_hospital_facilities' },
    ],
  },
  { label: 'Admissions', to: '/admission' },
  { label: 'Courses', to: '/courses' },
  { label: 'Events', to: '/events' },
  { label: 'News', to: '/news' },
  { label: 'Contact Us', to: '/contact' },
];

/** The mobile menu is a flat 2-column grid in the original design. */
export const MOBILE_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Infrastructure', to: '/facilities' },
  { label: 'Admissions', to: '/admission' },
  { label: 'Courses', to: '/courses' },
  { label: 'Events', to: '/events' },
  { label: 'News', to: '/news' },
  { label: 'Contact Us', to: '/contact' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'About the Institution',
    links: MAIN_NAV[1].children,
  },
  {
    title: 'Infrastructure & Facilities',
    links: [
      { label: 'Facilities', to: '/facilities' },
      { label: 'Hostel', to: '/hostel' },
      { label: 'Academic and Hospital facilities', to: '/academic_hospital_facilities' },
    ],
  },
  {
    title: 'Important Links',
    links: [
      { label: 'Admissions', to: '/admission' },
      { label: 'Recognition & Affiliation', to: '/recognition' },
      { label: 'Courses offered', to: '/courses' },
      { label: 'Anti-Ragging Activities', to: '/antiragging' },
      { label: 'Photo gallery', to: '/gallery' },
      { label: 'News - Press Release', to: '/news' },
    ],
  },
];
