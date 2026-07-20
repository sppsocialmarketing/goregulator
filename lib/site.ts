export type NavItem = { label: string; href: string };

export const site = {
  name: 'Regulator',
  url: 'https://goregulator.com',
  description: 'Washington cannabis vapes and concentrates. Big flavor, clean product, fair price.',
  discordUrl: 'https://discord.gg/regulator'
};

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Concentrates', href: '/concentrates' },
  { label: 'Vape', href: '/vape' },
  { label: 'Live Resin', href: '/live-resin' },
  { label: 'Disposables', href: '/disposables' },
  { label: 'Store Finder', href: '/stores' }
];
