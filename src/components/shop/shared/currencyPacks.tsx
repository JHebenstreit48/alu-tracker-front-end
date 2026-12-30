import type { CurrencyPack } from '@/types/shop';
import { formatShopPrice } from '@/utils/shop';

interface Props {
  title: string;
  currency: string;
  packs: CurrencyPack[];
}

function getExtra(pack: CurrencyPack): string {
  if (pack.firstPurchase) return `${pack.firstPurchase.toLocaleString('en-US')} the first time`;
  return pack.bonusPercent ? `+${pack.bonusPercent}% bonus` : '';
}

export default function CurrencyPacks({ title, currency, packs }: Props) {
  const hasExtras = packs.some(getExtra);

  return (
    <>
      <h3 className="eventHeading">{title}</h3>
      <table className="eventTable shopTable">
        <thead>
          <tr>
            <th scope="col">{currency}</th>
            <th scope="col">Price</th>
            {hasExtras && <th scope="col">Extra</th>}
          </tr>
        </thead>
        <tbody>
          {packs.map((pack) => (
            <tr key={pack.amount}>
              <th scope="row">{pack.amount.toLocaleString('en-US')}</th>
              <td>{formatShopPrice(pack.price)}</td>
              {hasExtras && <td>{getExtra(pack)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}