import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';

export default function Shop() {
  return (
    <div className="shop">
      <PageTab title="Shop">
        <Header className="shopHeader" />
        <main className="PageBody shop-body">
          <h1>Shop</h1>
          <p>Coming soon.</p>
        </main>
      </PageTab>
    </div>
  );
}