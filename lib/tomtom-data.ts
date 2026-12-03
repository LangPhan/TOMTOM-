export interface MenuItem {
  name: string;
  badge?: 'STAFF TOP PICK' | 'GOLD';
  spice?: '+' | '++';
  price: number;
  description?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
}

export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export const BRAND_COLOR = '#FF1515';

export const MARQUEE_ITEMS = [
  'MONDAY TO SUNDAY 11.00–20.00',
  'GOOD VIBES ONLY',
  'MONDAY TO SUNDAY 11.00–20.00',
  'GOOD VIBES ONLY',
  'MONDAY TO SUNDAY 11.00–20.00',
  'GOOD VIBES ONLY',
];

export const TOP_NAV_LINKS: NavLinkItem[] = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT', href: '/about' },
  { label: 'MENU', href: '/menu' },
  { label: 'BOOK EVENT', href: 'mailto:hello@tomtomeats.com', external: true },
  { label: 'FOLLOW US', href: 'https://www.instagram.com/tomtom.eat/', external: true },
];

export interface FooterLinkItem {
  label: string;
  href?: string;
  external?: boolean;
  hasArrow?: boolean;
}

export const FOOTER_LINKS: FooterLinkItem[] = [
  {
    label: 'PK HUSET',
    href: 'https://pkhuset.com',
    external: true,
    hasArrow: true,
  },
  {
    label: 'HELLO@TOMTOMEATS.COM',
    href: 'mailto:hello@tomtomeats.com',
    external: true,
    hasArrow: true,
  },
  {
    label: 'UberEATS',
    href: 'https://www.ubereats.com/se',
    external: true,
    hasArrow: true,
  },
];

export const MENU_HEADER = {
  title: 'MENU',
  subtitleLines: ['BANGKOK STREET FOOD,', 'EAT IN OR TAKEOUT.'],
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'rice-dishes',
    title: 'RICE DISHES',
    items: [
      {
        name: 'PAD BEEF',
        badge: 'STAFF TOP PICK',
        spice: '++',
        price: 139,
        description: 'Het nötfärs med thaibasilika, chili, vitlök, färska grönsaker, ris och röd curry',
      },
      {
        name: 'RED CURRY',
        spice: '+',
        price: 139,
        description: 'Röd curry med kokosmjölk, kycklinglår, tofu, färska grönsaker, chili, thaibasilika och ris',
      },
      {
        name: 'CHICKEN CASHEW',
        price: 149,
        description: 'Marinerad kyckling, rostade cashewnötter, färska grönsaker och ris',
      },
    ],
  },
  {
    id: 'noodle-dishes',
    title: 'NOODLE DISHES',
    items: [
      {
        name: 'PAD THAI',
        price: 139,
        description: 'Risnudlar med kycklinglår, tofu, ägg, böngroddar, jordnötter och syrlig tamarindsås',
      },
      {
        name: 'DRUNKEN NOODLES',
        spice: '++',
        price: 145,
        description: 'Breda nudlar med biff, lök, tofu, kycklinglår, thaibasilika, chili, vitlök, grönsaker och het sås',
      },
      {
        name: 'WOON SEN',
        badge: 'GOLD',
        price: 129,
        description: 'Glasnudlar med räkor, biff, kyckling, tofu, nötter, grönsaker, örter, chili, ajinomör och limedressing',
      },
    ],
  },
  {
    id: 'salads',
    title: 'SALADS',
    items: [
      {
        name: 'YUM YUM',
        spice: '+',
        price: 139,
        description: 'Biff/ost, kyckling/räkor/med grönsaker, örter, chili, jordnötter och syrlig limedressing',
      },
      {
        name: 'NAM PRIK',
        spice: '++',
        price: 139,
        description: 'Halstrad kycklinglår, tofu/biff/mild tärka, grönsaker, örter, krispig lök, nam prik-dressing och ris',
      },
    ],
  },
  {
    id: 'kids',
    title: 'KIDS',
    items: [
      {
        name: 'KIDS PAD THAI',
        price: 99,
        description: 'Risnudlar med kyckling, böngroddar och jordnötter',
      },
      {
        name: 'KIDS CHICKEN SOUR',
        price: 89,
        description: 'Kycklingspett med ris och sötsur sås',
      },
      {
        name: 'KIDS CHICKEN SATAY',
        price: 89,
        description: 'Kycklingspett med ris och jordnötssås',
      },
    ],
  },
  {
    id: 'sides',
    title: 'SIDES',
    items: [
      {
        name: 'SATAY STICKS',
        price: 59,
        description: 'Marinerad kycklingspett med syrlig jordnötssås och sötsås',
      },
      {
        name: 'SPICY STICKS',
        spice: '++',
        price: 59,
        description: 'Heta kycklingspett toppade med sesamfrön och nam prik-dressing',
      },
      {
        name: 'BUTTERFLY RICE',
        spice: '+',
        price: 29,
        description: 'Friterat ris/kycklingspett med rostade örter och nam prik-dressing',
      },
      {
        name: 'WHITE RICE',
        price: 20,
        description: 'Vitt ris toppat med rostade sesamfrön',
      },
    ],
  },
  {
    id: 'our-sodas',
    title: 'OUR SODAS',
    items: [
      {
        name: 'THAIBASIL & LIME',
        price: 39,
        description: 'Soda med färsk thaibasilika, lime och is',
      },
      {
        name: 'ICED TEA',
        price: 39,
        description: 'Soda med svart te, citron och is',
      },
      {
        name: 'CHILI & LEMON',
        spice: '+',
        price: 39,
        description: 'Soda med färsk chili, citron och is',
      },
    ],
  },
  {
    id: 'drinks',
    title: 'DRINKS',
    items: [
      { name: 'LÄSK', price: 25 },
      { name: 'TOMTOM LAGER 5.0%', price: 69 },
      { name: 'TOMTOM IPA 5.5%', price: 79 },
      { name: 'SINGHA 63 CL 5.0%', price: 109 },
      { name: 'LEO 63 CL 5.0%', price: 109 },
      { name: 'CHANG 36 CL', price: 45 },
      { name: 'TOMTOM RIESLING', price: 125 },
      { name: 'TOMTOM PINOT NOIR', price: 125 },
      { name: 'COFFEE', price: 20 },
      { name: 'TEA', price: 20 },
    ],
  },
];

export const ABOUT_CONTENT = {
  title: 'OUR STORY',
  paragraphs: [
    'Idén föddes i Asien 2003. Med vår ganska stora dröm om att en dag bygga världens bästa lemonadstånd.',
    'Sen hände livet. Vi reste, åt, mötte människor och förälskade oss i platser vi aldrig ville lämna. Och någonstans i Australien föll allt på plats. Människorna, värmen, gemenskapen och känslan av att livet var lite enklare där.',
    'Den känslan ville vi ta med hem. Skapa en plats där alla känner sig hemma, främlingar blir vänner och man stannar lite längre än man tänkt. Bra vibes, musik som Electric Feel och känslan av att hänga hos en gammal vän.',
    'Efter tusentals timmar av matlagning, lemonadtestande och kreativt kaos i ett alldeles för litet kök på Södermalm blev drömmen till slut verklighet.',
    'Namnet? Det kom från en sexårig pojke som testade våra lemonader under året och älskade dem så mycket att vi döpte stället efter honom. Det blev kanske inte riktigt det lemonadstånd vi en gång drömde om. Men lemonaderna är självklart med. I stället skapade vi en liten bit av allt vi älskat på våra resor. Smakerna, människorna, musiken och känslan av att vara precis där man vill vara.',
    'GOOD VIBES ONLY. NI SKA MED.',
  ],
  imageSrc: '/assets/aistudio/about_story_beach.png',
  imageAlt: 'Pojke på stranden med lemonad — TOMTOM Our Story',
};

export function getTotalMenuItemCount(categories: MenuCategory[] = MENU_CATEGORIES): number {
  return categories.reduce((sum, category) => sum + category.items.length, 0);
}

export function findMenuCategoryById(id: string, categories: MenuCategory[] = MENU_CATEGORIES): MenuCategory | undefined {
  return categories.find((cat) => cat.id === id);
}
