import CarLink from '@/components/events/shared/carLink';
import RewardLines from '@/components/events/shared/rewardLines';
import StockTable from '@/components/shop/events/stockTable';
import CurrencyPacks from '@/components/shop/shared/currencyPacks';
import type { CarPack, Shop } from '@/types/shop';
import { formatShopPrice, getShopCarNames } from '@/utils/shop';

function getCarPackPrice(pack: CarPack): string {
  if (!pack.unlocksAt) return formatShopPrice(pack.price);
  return `Unlocks at ${pack.unlocksAt.toLocaleString('en-US')} points`;
}

export default function EventShopStock({ shop }: { shop: Shop }) {
  const names = getShopCarNames(shop);
  const currencyPacks = shop.tokenPacks ?? shop.coinPacks ?? [];

  return (
    <>
      <StockTable
        title="Car packs"
        columns={['Car', 'Price']}
        rows={(shop.carPacks ?? []).map((pack) => [
          <CarLink carKey={pack.car} names={names} />,
          getCarPackPrice(pack),
        ])}
      />
      <StockTable
        title="Items seen in this shop"
        note="Items change, so these are examples and not the full list."
        columns={['Item', 'Price']}
        rows={(shop.items ?? []).map((item) => [
          <RewardLines rewards={[item.reward]} />,
          `${formatShopPrice(item.price)}${item.priceRises ? ' (goes up each time)' : ''}`,
        ])}
      />
      <StockTable
        title="Bundles"
        columns={['Bundle', 'Price', 'Limit']}
        rows={(shop.bundles ?? []).map((bundle) => [
          <>
            <strong>{bundle.name}</strong>
            {bundle.rewards && <RewardLines rewards={bundle.rewards} />}
          </>,
          formatShopPrice(bundle.price),
          bundle.limit ?? '',
        ])}
      />
      {currencyPacks.length > 0 && (
        <CurrencyPacks
          title={`${shop.currency} packs`}
          currency={shop.currency ?? 'Amount'}
          packs={currencyPacks}
        />
      )}
      <p className="eventNote">US prices before tax. Your price may differ by country or state.</p>
    </>
  );
}