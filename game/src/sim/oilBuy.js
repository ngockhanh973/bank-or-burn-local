// oilBuy.js — the oil shop at a docked beacon. 25 banked charts buys 40
// oil, up to the tank's capacity (which Tank refits raise). The shop shows
// the price, the amount and the new level before you pay.
import { OIL_BUY_AMOUNT, OIL_PRICE_BANKED } from '../core/constants.js';
import { buyOil, oilCapacity } from './oil.js';

export function oilShopOffer(state) {
  const cap = oilCapacity(state);
  const room = Math.max(0, cap - state.oil);
  const amount = Math.min(OIL_BUY_AMOUNT, room);
  return {
    price: OIL_PRICE_BANKED,
    amount,
    after: Math.min(cap, state.oil + OIL_BUY_AMOUNT),
    cap,
    affordable: state.banked >= OIL_PRICE_BANKED,
    full: room <= 0,
    label: 'BUY 40 OIL — 25 BANKED',
  };
}

export function buyOilAtBeacon(state) {
  return buyOil(state);
}

export function oilShopLabel(state) {
  const offer = oilShopOffer(state);
  if (offer.full) return 'TANK FULL';
  if (!offer.affordable) return 'NEED 25 BANKED FOR 40 OIL';
  return 'BUY ' + offer.amount + ' OIL — 25 BANKED (→ ' + Math.floor(offer.after) + '/' + offer.cap + ')';
}
