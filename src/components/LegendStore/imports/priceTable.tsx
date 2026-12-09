import CarName from '@/components/LegendStore/shared/carName';
import type { LegendStoreImport } from '@/types/LegendStore';

const HEADERS = ['Car', 'Car Rarity', 'Import Rarity', 'Trade Coin Cost', 'Daily Limit'];

type Props = {
  groups: { cls: string; rows: LegendStoreImport[] }[];
};

export default function ImportPriceTable({ groups }: Props) {
  return (
    <table className="responsiveTable responsiveTable--tc">
      <thead>
        <tr className="tableHeaderRow">
          {HEADERS.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      {groups.map(({ cls, rows }) => (
        <tbody key={cls}>
          <tr className="classDividerRow">
            <th colSpan={HEADERS.length}>Class {cls}</th>
          </tr>
          {rows.map((car) => (
            <tr key={`${car.Brand}-${car.Model}-${car.StarRank}`}>
              <td data-label="Car">
                <CarName brand={car.Brand} model={car.Model} rarity={car.CarRarity} />
              </td>
              <td data-label="Car Rarity">{car.CarRarity}</td>
              <td data-label="Import Rarity">{car.ImportRarity}</td>
              <td data-label="Trade Coins">{car.TradeCoinCost.toLocaleString()}</td>
              <td data-label="Daily Limit">{car.DailyLimit}</td>
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  );
}