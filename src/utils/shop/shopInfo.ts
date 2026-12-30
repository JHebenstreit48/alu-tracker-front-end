import type { CarNames } from '@/types/events';
import type { Shop, ShopPrice } from '@/types/shop';

export function formatShopPrice(price?: ShopPrice): string {
  if (!price) return 'Not known yet';
  if (!price.region) return `${price.amount.toLocaleString('en-US')} ${price.currency}`;

  const amount = price.amount.toLocaleString('en-US', {
    style: 'currency',
    currency: price.currency,
  });
  return price.from ? `From ${amount}` : amount;
}

export function getShopCarNames(shop: Shop): CarNames {
  const names: CarNames = {};
  const rewards = [
    ...(shop.items ?? []).map((item) => item.reward),
    ...(shop.bundles ?? []).flatMap((bundle) => bundle.rewards ?? []),
  ];

  for (const reward of rewards) {
    if (reward.normalizedKey && reward.name) names[reward.normalizedKey] = reward.name;
  }

  return names;
}