export interface WooCommerceOrderLineItem {
  name: string;
  quantity: number;
  price: number;
  total: string;
  sku?: string;
}

export interface WooCommerceOrderPayload {
  payment_method: string;
  payment_method_title: string;
  set_paid: boolean;
  billing: {
    first_name: string;
    last_name?: string;
    address_1: string;
    address_2?: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
    email: string;
    phone: string;
  };
  shipping: {
    first_name: string;
    address_1: string;
    address_2?: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
  };
  line_items: {
    name: string;
    quantity: number;
    price: number;
    subtotal: string;
    total: string;
  }[];
  meta_data?: { key: string; value: string }[];
}

export interface WooCommerceOrderResult {
  id: string | number;
  status: string;
  total: string;
  mock: boolean;
}
