// Випадні списки головного меню. Ключ — пункт верхнього рівня.
import type { Lang } from './site';
import { href, routes, t, type RouteKey } from '../i18n';
import { activityMenu, insideActivity } from './activity';

interface Item { href: string; label: string; hint?: string }
interface Submenu { items: Item[]; inside: RouteKey[]; aria: string }

export function submenus(lang: Lang): Partial<Record<RouteKey, Submenu>> {
  const uk = lang === 'uk';
  const s = t(lang);
  return {
    about: {
      inside: ['media'],
      aria: uk ? 'Показати розділи «Про мене»' : 'Show About sections',
      items: [
        { href: href('media', lang), label: s.media, hint: uk ? 'Біографія, фото, відео, тексти' : 'Biography, photos, videos, texts' },
        { href: `${href('about', lang)}#biography`, label: uk ? 'Біографія' : 'Biography', hint: uk ? 'Освіта, робота, посади' : 'Education, work, positions' },
        { href: `${href('about', lang)}#fakty`, label: uk ? 'Ключові факти' : 'Key facts', hint: uk ? 'Головне в кількох рядках' : 'The essentials in a few lines' },
      ],
    },
    activity: {
      inside: insideActivity,
      aria: uk ? 'Показати розділи «Діяльності»' : 'Show Activity sections',
      items: activityMenu.map((m) => ({ href: `${routes.activity[lang]}#${m.id}`, label: m[lang] })),
    },
  };
}
