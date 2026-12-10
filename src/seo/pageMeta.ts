import { absoluteUrl } from './site';

export interface PageMeta {
  title: string;
  description: string;
  canonicalPath: string;
}

const HOME_META: PageMeta = {
  title: 'Online Casino, Live Casino & Sports Betting | Uwinmax',
  description:
    'Play online casino games, live casino, poker, slots, table games and sports betting at Uwinmax. Enjoy secure gaming, fast payouts and premium casino entertainment.',
  canonicalPath: '/',
};

/** Exact pathname → meta from On-page Optimization Report (Uwinmax.com). */
const PAGE_META_BY_PATH: Record<string, PageMeta> = {
  '/': HOME_META,
  '/faq': {
    title: 'FAQ – Online Casino Help & Support | Uwinmax',
    description:
      'Find answers about online casino games, live casino, poker, sports betting, deposits, withdrawals, bonuses and account management at Uwinmax.',
    canonicalPath: '/faq',
  },
  '/contact': {
    title: 'Contact Uwinmax – Online Casino Customer Support',
    description:
      'Contact the Uwinmax support team for assistance with your online casino account, live casino games, sports betting, payments and technical questions.',
    canonicalPath: '/contact',
  },
  '/partners': {
    title: 'Affiliate Program – RevShare, CPA & Hybrid | Uwinmax',
    description:
      'Join the Uwinmax affiliate program. Earn RevShare, CPA, or hybrid commissions on slots, live casino, and sports. Real-time portal, USD payouts, dedicated partner support.',
    canonicalPath: '/partners',
  },
  '/about': {
    title: 'About Uwinmax – Trusted Online Casino Platform',
    description:
      'Learn about Uwinmax, a trusted online casino offering live casino, poker, sports betting, slots and secure gaming with leading casino providers.',
    canonicalPath: '/about',
  },
  '/terms': {
    title: 'Terms & Conditions | Uwinmax Online Casino',
    description:
      'Read the Uwinmax Terms & Conditions covering online casino games, sports betting, player accounts, bonuses, payments and responsible gaming.',
    canonicalPath: '/terms',
  },
  '/privacy': {
    title: 'Privacy Policy | Uwinmax',
    description:
      'Learn how Uwinmax collects, stores and protects your personal information while using our online casino, live casino and sports betting platform.',
    canonicalPath: '/privacy',
  },
  '/responsible-gaming': {
    title: 'Responsible Gaming | Safe Online Casino | Uwinmax',
    description:
      'Discover responsible gaming tools, player protection measures and support resources to help maintain a safe and enjoyable online casino experience.',
    canonicalPath: '/responsible-gaming',
  },
  '/aml': {
    title: 'Anti-Money Laundering Policy | Uwinmax',
    description:
      'Read the Anti-Money Laundering (AML) Policy explaining how Uwinmax protects players and complies with international gaming regulations.',
    canonicalPath: '/aml',
  },
  '/kyc': {
    title: 'KYC Policy | Identity Verification | Uwinmax',
    description:
      'Learn how Uwinmax verifies player identity (KYC), which documents are required, when checks apply, and how verification affects withdrawals.',
    canonicalPath: '/kyc',
  },
  '/cookies': {
    title: 'Website Cookie Policy | Uwinmax',
    description:
      'Learn how cookies improve your browsing experience, personalize content and enhance security while using the Uwinmax online casino platform.',
    canonicalPath: '/cookies',
  },
  '/category/type-slot': {
    title: 'Online Slot Games | Best Slot Casino Games | Uwinmax',
    description:
      'Play exciting online slot games featuring jackpots, bonus rounds and premium themes. Enjoy the best online casino slots at Uwinmax.',
    canonicalPath: '/category/type-slot',
  },
  '/category/type-live_casino': {
    title: 'Live Casino Games | Real Dealer Casino | Uwinmax',
    description:
      'Experience live casino games with professional dealers. Play blackjack, roulette, baccarat and more in real time at Uwinmax. Real Dealer Casino.',
    canonicalPath: '/category/type-live_casino',
  },
  '/category/type-mini_game': {
    title: 'Best Mini Casino Games Online | Uwinmax',
    description:
      'Play exciting mini casino games online with fast gameplay, rewarding features and instant entertainment at Uwinmax. Best Mini Casino Games Online.',
    canonicalPath: '/category/type-mini_game',
  },
  '/category/type-table': {
    title: 'Online Table Games | Blackjack, Roulette & More | Uwinmax',
    description:
      'Enjoy online table games including blackjack, roulette, baccarat and poker. Play premium casino table games securely at Uwinmax. Best Blackjack, Roulette & More.',
    canonicalPath: '/category/type-table',
  },
  '/category/type-crash': {
    title: 'Online Crash Games | Fast Casino Action | Uwinmax',
    description:
      'Play exciting online crash games with instant action, thrilling multipliers and rewarding gameplay only at Uwinmax. Best Online Crash Games and Fast Casino Action.',
    canonicalPath: '/category/type-crash',
  },
  '/category/type-fishing': {
    title: 'Online Fish Games | Fish Shooting Casino Games | Uwinmax',
    description:
      'Play online fish games featuring immersive fish shooting gameplay, best exciting rewards and premium casino entertainment at Uwinmax.',
    canonicalPath: '/category/type-fishing',
  },
  '/sports/prematch': {
    title: 'Pre-Match Sports Betting | Best Odds & Markets | Uwinmax',
    description:
      'Place pre-match sports bets on football, cricket, basketball, tennis and more at Uwinmax. Get competitive odds, diverse betting markets and a secure sportsbook experience.',
    canonicalPath: '/sports/prematch',
  },
  '/sports/live': {
    title: 'Live Sports Betting | Football, Cricket & More | Uwinmax',
    description:
      'Bet on live sports with real-time odds at Uwinmax. Enjoy live betting on football, cricket, basketball, tennis and more with fast markets and secure gameplay.',
    canonicalPath: '/sports/live',
  },
};

export function getPageMeta(pathname: string): PageMeta {
  const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return PAGE_META_BY_PATH[normalized] ?? HOME_META;
}

export function getCanonicalHref(meta: PageMeta): string {
  return absoluteUrl(meta.canonicalPath);
}

export { HOME_META, PAGE_META_BY_PATH };
