import { Link } from 'react-router-dom';
import type { CarNames } from '@/types/events';
import { getCarLabel } from '@/utils/events';

export default function CarLink({ carKey, names }: { carKey: string; names: CarNames }) {
  return <Link to={`/cars/${carKey}`}>{getCarLabel(names, carKey)}</Link>;
}