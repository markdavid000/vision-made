export interface Delivery {
  name: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  note: string;
}

export type DeliveryField = keyof Delivery;
