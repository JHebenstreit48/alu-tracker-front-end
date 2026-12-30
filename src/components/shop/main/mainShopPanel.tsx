import { Link } from 'react-router-dom';
import CurrencyPacks from '@/components/shop/shared/currencyPacks';
import type { Shop, ShopTab } from '@/types/shop';
import { formatDate } from '@/utils/passes';

export default function MainShopPanel({ shop, tab }: { shop: Shop; tab: ShopTab }) {
  const isCurrencies = tab.id === 'currencies';

  return (
    <article className="shopPanel">
      <h2 className="eventTitle">{tab.name}</h2>
      {tab.temporary && (
        <p className="eventDates">
          <strong>Temporary</strong>
          {tab.end && ` Until ${formatDate(tab.end)}`}
        </p>
      )}
      {tab.description && <p>{tab.description}</p>}
      {tab.link && (
        <p>
          <Link to={tab.link}>{tab.linkLabel ?? 'View more'}</Link>
        </p>
      )}
      {isCurrencies && (
        <>
          <CurrencyPacks title="Token packs" currency="Tokens" packs={shop.tokenPacks ?? []} />
          <CurrencyPacks title="Credit packs" currency="Credits" packs={shop.creditPacks ?? []} />
          <p className="eventNote">
            US prices before tax. Your price may differ by country or state.
          </p>
        </>
      )}
      {!tab.link && !isCurrencies && <p>More details are being added.</p>}
    </article>
  );
}