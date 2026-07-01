export interface CartLine {
  productId: string;
  slug: string;
  variantId: string;
  name: string;
  variantLabel: string;
  price: number;
  quantity: number;
  accent: string;
}

export interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
}
