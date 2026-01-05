
import { PackageType } from './types';

export const PIN_CODE = "1234";

export const PRODUCTS = ["Valencia Orange", "Murcott", "Lemon"];

export const CATEGORIES = ["CAT 1", "CAT 2"];

export const CARTON_COLORS = ["Black", "Green", "Blue", "White", "Lamarina", "Mr George"];

export const PACKAGE_TYPES: PackageType[] = [
  { id: "tc15", name: "TC 15 KG (Bottom + Top)", weight: 15, isBin: false, hasColor: true },
  { id: "ot15", name: "Open Top 15 KG", weight: 15, isBin: false, hasColor: true },
  { id: "pl15", name: "Plastic Box 15 KG", weight: 15, isBin: false, hasColor: false },
  { id: "pl10", name: "Plastic Box 10 KG", weight: 10, isBin: false, hasColor: false },
  { id: "bins", name: "BINS 600 KG", weight: 600, isBin: true, hasColor: false },
];

export const SIZES = {
  default: [36, 40, 48, 56, 64, 72, 80, 88, 100, 113, 125, 138],
  murcott: [32, 36, 40, 48, 56, 63, 72, 80, 88, 100],
};

export const PORTS = ["Rotterdam", "St. Petersburg", "Jebel Ali", "Valencia", "Hamburg"];
export const SHIPPING_LINES = ["Maersk", "MSC", "CMA CGM", "Hapag-Lloyd", "Cosco"];
