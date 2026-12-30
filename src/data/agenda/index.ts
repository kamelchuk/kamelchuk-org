// «Порядок денний ВР»: по одному JSON-файлу на день засідання (РРРР-ММ-ДД.json). Як додати день — docs/agenda.md.
// УВАГА: оригінал порядку денного від фракції та пропозиції Погоджувальної ради НЕ публікуємо і в репозиторій не кладемо.
import type { Lang } from '../site';
import { href } from '../../i18n';

type Text = string | string[];
export type Risk = 'низький' | 'середній' | 'високий';
export interface AgendaItem {
  no: string; card: string; section: string; stage: string; risk: Risk;
  title: { uk: string; en?: string }; gist: { uk: string; en?: string };
  fullTitle: string; initiators: string; committee: string; committeeDecision?: string;
  alternative?: { no: string; initiators: string };
  analysis: { essence: Text; pros: Text; risks: Text; attitude?: Text; eu: Text; verdict: string };
}
export interface AgendaDay { date: string; analysisPdf?: string; sources: string; items: AgendaItem[] }

const files = import.meta.glob<{ default: AgendaDay }>('./*.json', { eager: true });
/** Дні з документами, від найновішого. */
export const days: AgendaDay[] = Object.values(files).map((m) => m.default).sort((a, b) => b.date.localeCompare(a.date));

/** Заплановані засідання без документів (РРРР-ММ-ДД). Лише дати з офіційного календаря ВР. */
export const planned: string[] = [];

export const dayUrl = (date: string, lang: Lang) => `${href('agenda', lang)}${date}/`;
export const cardUrl = (card: string) => `https://itd.rada.gov.ua/billinfo/Bills/Card/${card}`;
export const riskClass: Record<Risk, string> = { 'низький': 'low', 'середній': 'mid', 'високий': 'high' };

const riskEn: Record<Risk, string> = { 'низький': 'low', 'середній': 'medium', 'високий': 'high' };
const stageEn: Record<string, string> = {
  'I читання + в цілому': '1st reading + adoption as a whole', 'I читання (за основу)': '1st reading',
  'II читання в цілому': '2nd reading, final', 'постанова': 'resolution',
};
export const riskLabel = (r: Risk, lang: Lang) => (lang === 'uk' ? `ризик: ${r}` : `risk: ${riskEn[r]}`);
export const stageLabel = (s: string, lang: Lang) => (lang === 'uk' ? s : stageEn[s] ?? s);

export function fmtDay(date: string, lang: Lang, weekday = true) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString(lang === 'uk' ? 'uk-UA' : 'en-GB', {
    ...(weekday && { weekday: 'long' }), day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).replace(/\s?р\.$/, '');
}
/** «1 питання», «8 питань» */
export function countLabel(n: number, lang: Lang) {
  if (lang === 'en') return `${n} ${n === 1 ? 'item' : 'items'}`;
  const few = n % 10 >= 1 && n % 10 <= 4 && !(n % 100 >= 11 && n % 100 <= 14);
  return `${n} ${few ? 'питання' : 'питань'}`;
}
