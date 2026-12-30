// Соціальні проєкти: сторінка «Діяльність» (блок #proiekty).
// logo — файл у public/images/projects; word — текстовий логотип, якщо окремого знака проєкт не має.

export interface Project {
  url: string;
  logo?: string;
  word?: 'polityka' | 'zbirtest';
  uk: { t: string; d: string; note?: string };
  en: { t: string; d: string; note?: string };
}

export const projects: Project[] = [
  {
    url: 'https://heroes.org.ua', logo: 'heroes.svg',
    uk: { t: 'Стіна пам\'яті світлих спогадів', d: 'Імена захисниць і захисників, які віддали життя за Україну з 2014 року. На стіні вже понад 13 000 імен.' },
    en: { t: 'Wall of Bright Memories', d: 'The names of the defenders who have given their lives for Ukraine since 2014. The wall already holds more than 13,000 names.' },
  },
  {
    url: 'https://chronikia.org', logo: 'chronikia.svg',
    uk: { t: 'Chronikia', d: 'Живі дані про країни світу з офіційних джерел: історія, культура, люди, поради для подорожей. Першою відкрито Україну.', note: 'Окрема співпраця з ГО Cardinal University' },
    en: { t: 'Chronikia', d: 'Live data about the countries of the world from official sources: history, culture, people and travel advice. Ukraine is the first country online.', note: 'A separate partnership with the NGO Cardinal University' },
  },
  {
    url: 'https://tendertest.org.ua', logo: 'tendertest.svg',
    uk: { t: 'TenderTest', d: 'Перевірка тендерів Prozorro на ознаки ризику: завищені ціни, неконкурентні умови, «тендер під одного».' },
    en: { t: 'TenderTest', d: 'Checks Prozorro tenders for signs of risk: inflated prices, uncompetitive terms, tenders tailored to a single bidder.' },
  },
  {
    url: 'https://pilgytest.org.ua', logo: 'pilgytest.svg',
    uk: { t: 'Пільги Тест', d: 'Відмічаєте свій статус і бачите всі пільги та виплати: суми, документи, кроки оформлення. Безкоштовно й без реєстрації.' },
    en: { t: 'Pilgy Test', d: 'Select your status and see every benefit and payment: amounts, documents and how to apply. Free, no registration.' },
  },
  {
    url: 'https://polityka.org.ua', word: 'polityka',
    uk: { t: 'Досьє політиків України', d: 'Посади, декларації та кар\'єра політиків і посадовців. Кожен факт має дату й посилання на першоджерело.' },
    en: { t: 'Profiles of Ukrainian politicians', d: 'Positions, asset declarations and careers of politicians and officials. Every fact has a date and a link to its source.' },
  },
];

/** Проєкти в роботі: показуємо без посилання, доки не запущено. */
export const upcoming: Project[] = [
  {
    url: 'https://zbirtest.org.ua', word: 'zbirtest',
    uk: { t: 'ZbirTest', d: 'Перевірка благодійних зборів і фондів, перш ніж задонатити.' },
    en: { t: 'ZbirTest', d: 'Checks fundraisers and charities before you donate.' },
  },
  {
    url: 'https://skarga24.org.ua', logo: 'skarga24.svg',
    uk: { t: 'Скарга24', d: 'Публічні скарги на органи влади й комунальні підприємства, які висять, доки їх не вирішать.' },
    en: { t: 'Skarga24', d: 'Public complaints about authorities and municipal companies that stay up until they are resolved.' },
  },
];

export const host = (p: Project) => p.url.replace('https://', '');
