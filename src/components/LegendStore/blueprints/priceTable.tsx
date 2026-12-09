import CarName from '@/components/LegendStore/shared/carName';
import { getBlueprintPrices, sumPrices } from '@/utils/LegendStore/blueprints/blueprintPrices';
import type { LegendStoreBlueprint } from '@/types/LegendStore';

const HEADERS = [
  'Car',
  'Blueprint 1',
  'Blueprint 2',
  'Blueprint 3',
  'Blueprint 4',
  'Blueprint 5',
  'Total',
];

type Props = {
  groups: { cls: string; rows: LegendStoreBlueprint[] }[];
};

export default function BlueprintPriceTable({ groups }: Props) {
  return (
    <table className="responsiveTable">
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
          {rows.map((car) => {
            const prices = getBlueprintPrices(car);
            return (
              <tr key={`${car.Brand}-${car.Model}-${car.StarRank}`}>
                <td data-label="Car">
                  <CarName brand={car.Brand} model={car.Model} rarity={car.CarRarity} />
                </td>
                {prices.map((v, i) => (
                  <td key={i} data-label={HEADERS[i + 1]}>
                    {v !== null ? v.toLocaleString() : ''}
                  </td>
                ))}
                <td data-label="Total">{sumPrices(prices).toLocaleString()}</td>
              </tr>
            );
          })}
        </tbody>
      ))}
    </table>
  );
}