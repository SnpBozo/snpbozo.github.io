/*
  Everything you normally change on the site lives in this file.

  COLLECTIONS are the sections of the Work page, in order. Each item:
    title:   name on the card
    client:  small line under the title
    format:  'short' (9:16) or 'long' (16:9)
    thumb:   image in thumbs/
    video:   YouTube link or ID (unlisted is fine). Empty = shows "coming soon".
*/

const SITE = {
  name: 'Ahmed Esam',
  photo: 'assets/ahmed.webp',
  // showreel: a YouTube ID once uploaded; until then the light local copy plays
  showreel: { youtube: 'drtRDvXF_X0', file: 'assets/showreel-720.mp4', poster: 'assets/reel-poster.webp', length: '1:48' },
  whatsapp: '201140240037',
  instagram: 'snpbozo',
  drive: 'https://drive.google.com/drive/folders/1HiQttK8LDnPqjREZnyfIpCqy6YBIgS_o',
  stats: [['8+', 'Years editing'], ['2,000+', 'Videos delivered'], ['30+', 'Brands & clients'], ['12', 'Industries']],
  // every brand worked with (the logo grid shows the ones we have logos for; this list shows them all)
  brands: ['Tetra · Rooh', 'CarPlex', 'Stone Lift', 'Dawlia Lift', 'Ritello', 'Moon Tissues', 'Bazaar Sohar', 'Thuriya', 'Alvia', 'Riviera Salalah',
           'Hay Majd', 'Malaz', 'Al Rasiyat', 'Al Mukhatat Real Estate', 'Blumeria', 'OnPlan', 'Bonyan', 'Al Itqan', 'Usool', 'Tathmeer',
           'Al Noor', 'Live Oman', 'Asaar Real Estate', 'DHM Oman', 'My Space', 'Chinese Cars Me', 'PUBG Mobile MENA', 'Elevate Talks',
           '4D Medical Clinics', 'Amir Design', 'Dmart', 'Khatti', "Bella's Café", 'Al Batinah Expo', 'Yas Point', 'House of Shazay', 'GEF', 'Samko', 'Creative Soul'],
  clients: [
    { logo: 'clint-logos/1.png', name: 'Blumeria' }, { logo: 'clint-logos/2.png', name: 'Thuriya' },
    { logo: 'clint-logos/3.png', name: 'Bazaar Sohar' }, { logo: 'clint-logos/4.png', name: 'Hay Majd' },
    { logo: 'clint-logos/5.png', name: 'Malaz' }, { logo: 'clint-logos/6.png', name: 'Alvia' },
    { logo: 'clint-logos/7.png', name: 'Al Mukhatat Real Estate' }, { logo: 'clint-logos/8.png', name: 'Riviera Salalah' },
    { logo: 'clint-logos/9.png', name: 'Al Rasiyat' }, { logo: 'clint-logos/creative-soul.svg', name: 'Creative Soul' },
  ],
};

const S = 'short', L = 'long';
const COLLECTIONS = [
  { id: 'cinematic', title: 'Cinematic', italic: '& Travel', withReel: true,
    line: 'Travel series, brand films and openings — shot to feel, cut to move.',
    items: [
      { title: 'Rooh · Musandam Zipline', client: 'Rooh series · Tetra', format: S, thumb: 'thumbs/rooh2.webp' },
      { title: 'Pure', client: 'Brand film', format: L, thumb: 'thumbs/01.jpg' },
      { title: 'Rooh · Turtles', client: 'Rooh series · Tetra', format: S, thumb: 'thumbs/rooh7.webp' },
      { title: 'Amir Design', client: 'Teaser', format: S, thumb: 'thumbs/03.jpg' },
      { title: 'Bazaar Sohar', client: 'Brand ad', format: L, thumb: 'thumbs/bazarad.webp', video: 'lt6mM_ZjfAY' },
      { title: 'Rooh · Episode 1', client: 'Rooh series · Tetra', format: S, thumb: 'thumbs/rooh1.webp' },
      { title: 'Abdullah Kora', client: 'Sports film', format: L, thumb: 'thumbs/72.jpg', video: '1xOVKiQPoyo' },
      { title: 'Dawlia Lift · Nile Boats', client: 'Music video', format: L, thumb: 'thumbs/nile.webp' },
      { title: 'Rooh · Heritage', client: 'Rooh series · Tetra', format: S, thumb: 'thumbs/rooh8h.webp' },
    ] },
  { id: 'commercial', title: 'Commercials', italic: '& Brands',
    line: 'Product launches, TV spots and social ads that sell without shouting.',
    items: [
      { title: 'CarPlex', client: 'Brand teaser · KSA', format: L, thumb: 'thumbs/carplex2.webp' },
      { title: 'CarPlex', client: 'Social ad', format: S, thumb: 'thumbs/carplexad.webp' },
      { title: 'Ritello', client: 'Product reel', format: S, thumb: 'thumbs/24.jpg' },
      { title: 'Stone Lift · District 5', client: 'Elevators · Egypt', format: L, thumb: 'thumbs/sld5.webp' },
      { title: 'Stone Lift · The First Mistake', client: 'Talking head series', format: S, thumb: 'thumbs/slmistake.webp', video: 'PDIYoC7yHsk' },
      { title: 'Stone Lift · Panorama Villa', client: 'Elevators · Egypt', format: L, thumb: 'thumbs/slpano.webp' },
      { title: 'Moon Tissues', client: 'FMCG · KSA', format: S, thumb: 'thumbs/41.jpg' },
      { title: 'Razer Naga V3 Pro', client: 'Tech review', format: S, thumb: 'thumbs/19.jpg' },
      { title: 'Dawlia Lift · Isola', client: 'Elevators', format: L, thumb: 'thumbs/isola.webp' },
      { title: 'Nissan Patrol Platinum', client: 'Automotive', format: S, thumb: 'thumbs/nissan.webp' },
      { title: 'PUBG Mobile', client: 'Gaming · MENA', format: S, thumb: 'thumbs/23.jpg' },
      { title: 'Ritello', client: 'Product reel', format: S, thumb: 'thumbs/25.jpg' },
      { title: 'EXEED TXL', client: 'Automotive', format: S, thumb: 'thumbs/exeed.webp' },
      { title: 'Infinix', client: 'Tech', format: S, thumb: 'thumbs/37.jpg' },
    ] },
  { id: 'real-estate', title: 'Real Estate', italic: '& Retail',
    line: 'Launches, tours and malls across Oman, UAE and KSA — from drone to handover.',
    items: [
      { title: 'Yas Point', client: 'Real estate · Abu Dhabi', format: S, thumb: 'thumbs/yas.webp' },
      { title: 'Alvia Muscat', client: 'Real estate · Oman', format: S, thumb: 'thumbs/57.jpg' },
      { title: 'Al Itqan', client: 'Real estate', format: L, thumb: 'thumbs/53.jpg', video: 'kykpGh08Lrw' },
      { title: 'Riviera Salalah', client: 'Real estate · Oman', format: S, thumb: 'thumbs/44.jpg' },
      { title: 'Tathmeer', client: 'Real estate', format: S, thumb: 'thumbs/36.jpg' },
      { title: 'Al Thuraya 360', client: 'Real estate · Oman', format: S, thumb: 'thumbs/26.jpg', video: 'BM7eRCZQ59k' },
      { title: 'Bazaar Sohar', client: 'Retail · Oman', format: L, thumb: 'thumbs/04.jpg' },
      { title: 'OnPlan', client: 'Real estate · Dubai', format: S, thumb: 'thumbs/31.jpg' },
      { title: 'Usool', client: 'Real estate', format: S, thumb: 'thumbs/48.jpg', video: 'I7CYTGNqMns' },
      { title: 'Hay Majd', client: 'Real estate · Oman', format: S, thumb: 'thumbs/12.jpg' },
      { title: 'Al Noor', client: 'Real estate', format: S, thumb: 'thumbs/71.jpg', video: 'RL4wbbsIhnY' },
    ] },
  { id: 'stories', title: 'Podcasts, Docs', italic: '& Events',
    line: 'Long-form stories, podcast promos and conferences — structure that holds attention.',
    items: [
      { title: 'The Emirati Genome', client: 'Documentary · UAE', format: S, thumb: 'thumbs/genome.webp' },
      { title: 'Elevate Talks × Samko', client: 'Podcast teaser', format: L, thumb: 'thumbs/samko.webp' },
      { title: 'GEF · Event recap', client: 'Event recap', format: S, thumb: 'thumbs/gef.webp' },
      { title: 'Elevate Talks × Samko', client: 'Podcast reel', format: S, thumb: 'thumbs/samkoreel.webp' },
      { title: 'Deal Room', client: 'Event reel', format: S, thumb: 'thumbs/dealroom.webp' },
      { title: 'Majd · Design & Build Week', client: 'Event · Oman', format: L, thumb: 'thumbs/18.jpg', video: '4nrNHh4bccQ' },
      { title: 'Elevate Talks', client: 'Podcast promo', format: L, thumb: 'thumbs/elevate.webp' },
      { title: 'Ramadan Iftar', client: 'Event', format: S, thumb: 'thumbs/64.jpg' },
      { title: 'Conference recap', client: 'Event · UAE', format: L, thumb: 'thumbs/tvc.webp' },
      { title: 'Al Batinah Expo', client: 'Event · Oman', format: L, thumb: 'thumbs/33.jpg' },
    ] },
  { id: 'social', title: 'Social, Medical', italic: '& Motion',
    line: 'Short-form that stops the scroll — clinics, creators, motion graphics and AI.',
    items: [
      { title: '4D Medical Clinics', client: 'Medical · Lip Booster', format: S, thumb: 'thumbs/02.jpg' },
      { title: 'Dental clinic', client: 'Medical · 3D', format: S, thumb: 'thumbs/60.jpg' },
      { title: 'House of Shazay', client: 'Beauty · Opening promo', format: L, thumb: 'thumbs/hos.webp' },
      { title: 'House of Shazay', client: 'Lifestyle reel', format: S, thumb: 'thumbs/hosl.webp' },
      { title: 'AI hospitality film', client: 'AI video', format: L, thumb: 'thumbs/ai1.webp' },
      { title: 'Dmart', client: 'Motion · retail', format: S, thumb: 'thumbs/dmart.webp' },
      { title: 'Aesthetic clinic', client: 'Medical', format: S, thumb: 'thumbs/68.jpg' },
      { title: 'Creator reel', client: 'Social', format: S, thumb: 'thumbs/50.jpg' },
      { title: 'Khatti', client: 'Motion graphics', format: S, thumb: 'thumbs/78.jpg' },
      { title: 'Car news', client: 'Social · automotive', format: S, thumb: 'thumbs/81.jpg' },
    ] },
];
