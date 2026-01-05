
export type ProductStatus = 'In Stock' | 'Shipped';

export interface PackageType {
  id: string;
  name: string;
  weight: number;
  isBin: boolean;
  hasColor: boolean;
}

export interface Pallet {
  palletCode: string;
  trackingCode: string;
  product: string;
  category: string;
  packageType: string;
  packageName: string;
  size: number;
  palletType: 'Normal' | 'Euro';
  color: string;
  quantity: number;
  netWeight: number;
  status: ProductStatus;
  productionDate: string;
}

export interface Shipment {
  id: string;
  customer: string;
  destination: string;
  containerNo: string;
  shippingLine: string;
  pallets: string[]; // Pallet codes
  date: string;
}

export type TabType = 'dashboard' | 'production' | 'inventory' | 'loading' | 'settings';
