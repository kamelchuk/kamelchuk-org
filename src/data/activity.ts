// Дані сторінки «Діяльність»: ролі, тимчасові комісії, звіти.
import type { RouteKey } from '../i18n';
import bills from './bills.json';

/** Підпункти меню «Діяльність» — якорі на сторінці. */
export const activityMenu = [
  { id: 'diialnist', uk: 'Чим я займаюся', en: 'What I do' },
  { id: 'novyny', uk: 'Новини', en: 'News' },
  { id: 'zvity', uk: 'Звіти', en: 'Reports' },
  { id: 'bills', uk: 'Мої законопроєкти', en: 'My bills' },
  { id: 'okruh', uk: 'Округ №124', en: 'District 124' },
  { id: 'proiekty', uk: 'Соціальні проєкти', en: 'Social projects' },
] as const;

/** Розділи, що сховані з меню верхнього рівня, бо зібрані в «Діяльності». */
export const insideActivity: RouteKey[] = ['reports', 'news', 'district'];

interface Role { to: RouteKey | `#${string}`; uk: [tag: string, title: string, text: string, link: string]; en: [tag: string, title: string, text: string, link: string] }
export const roles: Role[] = [
  {
    to: '#bills',
    uk: ['Київ', 'Верховна Рада України', 'Член Комітету з питань енергетики та житлово-комунальних послуг.', 'Мої законопроєкти'],
    en: ['Kyiv', 'Verkhovna Rada of Ukraine', 'Member of the Committee on Energy, Housing and Utilities.', 'My bills'],
  },
  {
    to: '#novyny',
    uk: ['Страсбург', 'Парламентська асамблея Ради Європи', 'Заступник члена Постійної делегації України.', 'Новини з ПАРЄ'],
    en: ['Strasbourg', 'Parliamentary Assembly of the Council of Europe', 'Substitute member of Ukraine\'s Permanent Delegation.', 'PACE news'],
  },
  {
    to: 'party',
    uk: ['Уся Україна', 'Партія «Українська Нація»', 'Очолюю партію з квітня 2025 року.', 'Про партію'],
    en: ['Across Ukraine', 'Ukrainian Nation party', 'I have led the party since April 2025.', 'About the party'],
  },
  {
    to: 'district',
    uk: ['Шептицький', 'Округ №124, Львівська область', 'Робота з виборцями та громадами. Приймальня: вул. Стуса, 20.', 'Про округ'],
    en: ['Sheptytskyi', 'District No. 124, Lviv region', 'Work with voters and communities. Office: 20 Stusa St.', 'About the district'],
  },
  {
    to: 'about',
    uk: ['Благодійність', 'Допомога військовим і ветеранам', 'Фонд Родини Камельчуків, Центр Відновлення Ветеранів, Центр Підтримки Військових.', 'Про організації'],
    en: ['Philanthropy', 'Support for soldiers and veterans', 'Kamelchuk Family Foundation, Veterans Recovery Center, Military Support Center.', 'About the organisations'],
  },
  {
    to: '#novyny',
    uk: ['Міжнародна співпраця', 'Ініціатива Трьох Морів', 'Учасник міжфракційного депутатського об\'єднання: співпраця країн між Балтійським, Чорним та Адріатичним морями.', 'Новини'],
    en: ['International cooperation', 'Three Seas Initiative', 'Member of the cross-party parliamentary group: cooperation between countries of the Baltic, Black and Adriatic seas.', 'News'],
  },
];

/** Джерело: картка депутата на сайті ВР, https://people.rada.gov.ua/body/view/mp-d124_1_skl9/card2 (перевірено 30.12.2026). */
export const commissionsSource = 'https://people.rada.gov.ua/body/view/mp-d124_1_skl9/card2';
export const commissions = [
  {
    uk: { role: 'Член комісії', when: 'Працює з 30 квітня 2026', t: 'Взаємодія з корінними народами Росії', d: 'Народи, яких Росія колонізувала, мають право на власний голос. Комісія готує основи державної політики України щодо їхніх національних рухів, пропонує зміни до законів і налагоджує співпрацю з парламентами інших країн, ПАРЄ та ОБСЄ.', full: 'Тимчасова спеціальна комісія Верховної Ради України з підготовки і попереднього розгляду питань державної політики України щодо взаємодії з національними рухами малих та корінних народів Російської Федерації.' },
    en: { role: 'Member', when: 'Since 30 April 2026', t: 'Engagement with the indigenous peoples of Russia', d: 'The peoples colonised by Russia have a right to their own voice. The commission is preparing the foundations of Ukraine\'s state policy towards their national movements, proposes changes to legislation and builds cooperation with other parliaments, PACE and the OSCE.', full: 'Temporary Special Commission of the Verkhovna Rada of Ukraine on Ukraine\'s state policy on engagement with the national movements of the small and indigenous peoples of the Russian Federation.' },
  },
  {
    uk: { role: 'Голова комісії', when: 'Грудень 2020 – лютий 2022', t: 'Чому вугільні підприємства збиткові', d: 'Комісія з\'ясовувала, чому державні шахти працюють у збиток. Від відповіді залежать зарплати шахтарів і майбутнє шахтарських міст.', full: 'Тимчасова слідча комісія Верховної Ради України з питань розслідування причин збитковості підприємств вугільно-промислового комплексу.' },
    en: { role: 'Chair', when: 'December 2020 – February 2022', t: 'Why coal enterprises lose money', d: 'The commission examined why state-owned mines operate at a loss. Miners\' wages and the future of mining towns depend on the answer.', full: 'Temporary Investigative Commission of the Verkhovna Rada of Ukraine on the causes of losses at coal industry enterprises.' },
  },
];

/** Звіти. Без дати (asOf) рядок показується як «Готується». */
interface Report { asOf?: string; to?: '#bills'; uk: [title: string, text: string]; en: [title: string, text: string] }
export const reports: Report[] = [
  {
    asOf: bills.updated, to: '#bills',
    uk: ['Законопроєкти', `Власні ініціативи: ${bills.stats.own}. Документи у співавторстві: ${bills.stats.coauthored}. Для кожної ініціативи є статус розгляду.`],
    en: ['Bills', `Own initiatives: ${bills.stats.own}. Co-authored documents: ${bills.stats.coauthored}. Each initiative shows its current status.`],
  },
  {
    asOf: '2026-11-23',
    uk: ['Участь у роботі Ради', 'Присутність близько 77 % засідань, 67 виступів із трибуни.'],
    en: ['Work in the chamber', 'Present at about 77% of sittings, 67 speeches from the rostrum.'],
  },
  { uk: ['Річний звіт за 2026 рік', 'Підсумки року: закони, звернення, допомога, робота в окрузі.'], en: ['Annual report 2026', 'The year in review: laws, appeals, assistance and district work.'] },
  { uk: ['Голосування', 'Як я голосував за ключові рішення парламенту.'], en: ['Votes', 'How I voted on key decisions of parliament.'] },
  { uk: ['Депутатські запити', 'Запити й звернення до органів влади в інтересах громадян.'], en: ['Inquiries', 'Official inquiries to authorities on behalf of citizens.'] },
];
