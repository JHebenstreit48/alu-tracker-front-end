import { useSearchParams } from 'react-router-dom';
import MainShopPanel from '@/components/shop/main/mainShopPanel';
import ShopMessage from '@/components/shop/shared/shopMessage';
import { useShops } from '@/hooks/shop';
import { getItemStatus } from '@/utils/shared/seasonItems';

export default function MainShopContent() {
  const { shops, loading, error } = useShops();
  const [params, setParams] = useSearchParams();

  const shop = shops.find((item) => item.shopType === 'main');
  const tabs = (shop?.tabs ?? []).filter((tab) => getItemStatus(tab) !== 'Ended');
  const selected = tabs.find((tab) => tab.id === params.get('tab')) ?? tabs[0];

  if (loading || error || !shop || !selected) {
    return <ShopMessage loading={loading} error={error} empty="The shop has not been added yet." />;
  }

  return (
    <MainShopPanel
      key={selected.id}
      shop={shop}
      tabs={tabs}
      tab={selected}
      onTabChange={(id) => setParams({ tab: id }, { replace: true })}
    />
  );
}