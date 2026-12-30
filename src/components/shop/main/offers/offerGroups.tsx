import OfferCards from '@/components/shop/main/offers/offerCards';
import type { ShopOfferGroup } from '@/types/shop';
import { getOfferDates } from '@/utils/shop';

interface Props {
  groups: ShopOfferGroup[];
  tabName: string;
}

export default function OfferGroups({ groups, tabName }: Props) {
  return (
    <>
      {groups.map((group) => {
        const dates = getOfferDates(group);
        const hasTitle = group.title !== tabName;

        return (
          <section key={group.id} className="offerGroup" aria-label={group.title}>
            {(hasTitle || dates) && (
              <div className="offerGroup__top">
                {hasTitle && <h3>{group.title}</h3>}
                <span>{dates}</span>
              </div>
            )}
            <OfferCards offers={group.offers ?? []} />
          </section>
        );
      })}
    </>
  );
}