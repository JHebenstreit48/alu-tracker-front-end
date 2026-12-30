import type { EventReward } from '@/types/events';
import type { ShopPrice } from '@/types/shop/shopTypes';

export type ShopOffer = {
  name: string;
  price?: ShopPrice;
  access?: string;
  limit?: number;
  note?: string;
  rewards?: EventReward[];
};

export type ShopOfferCar = { class: string; name: string; normalizedKey: string };

export type ShopOfferGroup = {
  id: string;
  tabId: string;
  seasonId?: string;
  title: string;
  seen?: string;
  end?: string;
  offers?: ShopOffer[];
  cars?: ShopOfferCar[];
};