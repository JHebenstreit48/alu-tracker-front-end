import { useState } from "react";
import type { Car } from "@/types/shared/car";
import { getCarImageUrl } from "@/utils/shared/imageUrl";
import KeyInfo from "@/components/CarDetails/Tables/KeyInfo";

interface CarImageProps {
  car: Car;
  trackerMode?: boolean;
  keyObtained?: boolean;
  onKeyObtainedChange?: (obtained: boolean) => void;
}

const CarImage: React.FC<CarImageProps> = ({
  car,
  trackerMode = false,
  keyObtained = false,
  onKeyObtainedChange,
}) => {
  const [errored, setErrored] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const src = getCarImageUrl(car.image);
  const alt = `${car.brand} ${car.model}`;
  const containerClass = `carImageContainer ${car.keyCar ? "isKeyCar" : "isNonKeyCar"}`;

  const keyPanel = car.keyCar ? (
    <KeyInfo
      car={car}
      trackerMode={trackerMode}
      keyObtained={keyObtained}
      onKeyObtainedChange={onKeyObtainedChange}
    />
  ) : null;

  if (car.imageStatus === "Removed") {
    return (
      <div className={containerClass}>
        <div className="carImagePlaceholder">
          <span className="carImagePlaceholderText">
            No longer available in game
          </span>
        </div>
        {keyPanel}
      </div>
    );
  }

  return (
    <div className={containerClass}>
      {!errored && (
        <img
          src={src}
          alt={alt}
          className="carImage"
          style={{ display: loaded ? "flex" : "none" }}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
        />
      )}

      {(!loaded || errored) && (
        <div className="carImagePlaceholder">
          {errored && (
            <span className="carImagePlaceholderText">
              Image not yet available
            </span>
          )}
        </div>
      )}

      {keyPanel}
    </div>
  );
};

export default CarImage;