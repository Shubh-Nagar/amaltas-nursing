/** Photo gallery + press clippings. Paths are relative to the image host (config/site.js). */

// Home page masonry: the aspect ratios alternate exactly as in the original design.
export const HOME_GALLERY = [
  { title: 'Library', image: 'images/library.jpg', aspect: 'aspect-[3/4]' },
  { title: 'Aids Lab', image: 'images/aids_lab.jpg', aspect: 'aspect-square' },
  { title: 'Community Lab', image: 'images/community_lab.jpg', aspect: 'aspect-[4/3]' },
  { title: 'Lecture Room', image: 'images/lecture_room.jpg', aspect: 'aspect-[3/4]' },
  { title: 'Nutrition Lab', image: 'images/nurition_lab.jpg', aspect: 'aspect-[4/3]' },
  { title: 'Nursing Foundation Lab', image: 'images/nursing_foundation_lab.jpg', aspect: 'aspect-square' },
  { title: 'OBG Lab', image: 'images/obg_lab.jpg', aspect: 'aspect-[3/4]' },
  { title: 'Paediatric Lab', image: 'images/paediatric_lab.jpg', aspect: 'aspect-[4/3]' },
];

// Photo Gallery page ("Campus & Labs")
export const GALLERY = [
  ...HOME_GALLERY.map(({ title, image }) => ({ title, image })),
  { title: 'Campus Building', image: 'images/building.jpg' },
  { title: 'B.Sc Nursing', image: 'images/1new.jpg' },
  { title: 'GNM', image: 'images/2new.jpg' },
  { title: 'M.Sc Nursing', image: 'images/11.jpg' },
];

// Photo Gallery page ("Campus Life"): the old site's photo gallery (photogallery.asp)
export const PHOTO_GALLERY = Array.from({ length: 15 }, (_, i) => `images/photogallery/${i + 1}.jpg`);

// News page video (YouTube id), as embedded on the old site's news.asp
export const NEWS_VIDEO_ID = '4UNtzmyqQ0c';

// News - Press Release clippings (newest first)
export const NEWS_CLIPPINGS = [
  'news/suicide%20day-1.jpg',
  'news/suicide%20day.jpg',
  'news/breastfeeding-1.jpg',
  'news/breastfeeding.jpg',
  'news/yoga-1.jpg',
  'news/yoga.jpg',
  'news/9.jpg',
  'news/8.jpg',
  'news/7.jpg',
  'news/6.jpeg',
  'news/5.jpeg',
  'news/4.jpeg',
  'news/3.jpeg',
  'news/1.jpeg',
  'news/2.jpeg',
];
