interface Props {
  loading: boolean;
  error: boolean;
  empty: string;
}

export default function ShopMessage({ loading, error, empty }: Props) {
  let message = empty;
  if (loading) message = 'Loading shop...';
  if (error) message = 'Could not load the shop. Please try again later.';

  return (
    <section className="eventsPanel">
      <p className="eventsEmpty">{message}</p>
    </section>
  );
}