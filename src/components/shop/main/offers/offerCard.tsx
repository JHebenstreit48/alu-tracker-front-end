import type { ReactNode } from 'react';

interface Props {
  name: string;
  price: string;
  details?: string[];
  children?: ReactNode;
}

export default function OfferCard({ name, price, details = [], children }: Props) {
  return (
    <li className="offerCard">
      <h4>{name}</h4>
      {children}
      {details.map((detail) => (
        <p key={detail} className="offerCard__detail">
          {detail}
        </p>
      ))}
      <strong className="offerCard__price">{price}</strong>
    </li>
  );
}