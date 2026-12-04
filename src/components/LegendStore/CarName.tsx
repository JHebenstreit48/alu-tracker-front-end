interface Props {
  brand: string;
  model: string;
  rarity: string;
}

export default function CarName({ brand, model, rarity }: Props) {
  return (
    <span className="carName">
      {rarity && (
        <span
          className={`rarityBar rarityBar--${rarity.toLowerCase()}`}
          role="img"
          aria-label={rarity}
          title={rarity}
        />
      )}
      <span>
        {brand} {model}
      </span>
    </span>
  );
}