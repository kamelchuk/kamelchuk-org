// Дані сторінки «Матеріали для медіа». Підписи й біографії: media-kit.json (з нього ж scripts/build-media-kit.py робить файли для завантаження).
import kit from './media-kit.json';

export const captions = kit.captions;
export const bio = kit.bio;
export const bioLengths = [
  { id: 'short', uk: ['Коротко', 'для анонсу'], en: ['Short', 'for announcements'] },
  { id: 'medium', uk: ['Середня', 'для статті'], en: ['Medium', 'for articles'] },
  { id: 'full', uk: ['Повне резюме', 'усі посади'], en: ['Full CV', 'all positions'] },
] as const;

/** media@ пересилає листи на пошту Юрія Камельчука. */
export const pressContact = { phone: '+38 067 332 4488', email: 'media@kamelchuk.org' };

/** Нові фото: покласти файл у public/images/press/ і додати рядок сюди та в PHOTOS у scripts/build-media-kit.py. */
export const pressPhotos = [
  { src: '/images/press/yurii-kamelchuk-portrait.jpg', size: '1290 × 1935, JPG', uk: 'Портрет, вертикальний', en: 'Portrait, vertical' },
  { src: '/images/press/kamelchuk-portrait-square.jpg', size: '1290 × 1290, JPG', uk: 'Портрет, квадрат', en: 'Portrait, square' },
  { src: '/images/press/kamelchuk-portrait-wide.jpg', size: '1290 × 726, JPG', uk: 'Кадр для сайту, 16:9', en: 'Web banner, 16:9' },
];

/** Відео з YouTube-каналу; обкладинки в public/images/media/{id}.jpg. */
export const pressVideos = [
  { id: 'dxBj4Ut9BaU', length: '5:52', uk: '«Влада говорить із суспільством, як із дітьми»: про НАБУ, СБУ і наркотрафік', en: '"The authorities talk to society as if to children": on NABU, the SBU and drug trafficking' },
  { id: 'q2yZRkvO-gs', length: '5:48', uk: 'Українська ракета вдесятеро дешевша за «Томагавк». Чому не масштабуємо?', en: 'A Ukrainian missile costs a tenth of a Tomahawk. Why are we not scaling up?' },
  { id: 'dDdKH-JeL5o', length: '48:17', uk: 'Запитай політика №2: трудова міграція і чому депутати відірвані від реальності', en: 'Ask a Politician No. 2: labour migration and why MPs are out of touch with reality' },
];

export const askTopics = {
  uk: [
    ['Енергетика й тарифи', 'Ринок електроенергії, борги, комунальні послуги.'],
    ['Вугільна галузь', 'Державні шахти, зарплати шахтарів, майбутнє шахтарських міст.'],
    ['Рада Європи', 'Робота української делегації в ПАРЄ, Спеціальний трибунал щодо злочинів РФ.'],
    ['Корінні народи Росії', 'Державна політика України щодо їхніх національних рухів.'],
    ['Публічні закупівлі', 'Ознаки ризику в тендерах Prozorro, проєкт TenderTest.'],
  ],
  en: [
    ['Energy and tariffs', 'The electricity market, debts, utilities.'],
    ['The coal industry', 'State-owned mines, miners\' wages, the future of mining towns.'],
    ['Council of Europe', 'The Ukrainian delegation\'s work in PACE, the Special Tribunal for Russia\'s crimes.'],
    ['Indigenous peoples of Russia', 'Ukraine\'s state policy towards their national movements.'],
    ['Public procurement', 'Risk signs in Prozorro tenders, the TenderTest project.'],
  ],
};
