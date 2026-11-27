export const statusLabels = {
  released: '公開済み',
  'coming-soon': '公開準備中',
  development: '開発中',
} as const;

export const characters: Record<string, { name: string; asset: string }> = {
  driftpilot: { name: 'ミラリン', asset: 'mirarin-flight.webp' },
  commandpilot: { name: 'ルディ', asset: 'rudy-flight.webp' },
  unisonpilot: { name: 'ピュンタ', asset: 'pyunta-flight.webp' },
  partspilot: { name: 'キュビミン', asset: 'cubimin-flight.webp' },
};
