import "server-only";
import { getAllProducts, getProductBySlug as getMockProductBySlug } from "@/lib/products";
import type { Product } from "@/types/product";
import type { CartLine, ShippingDetails } from "@/types/cart";
import type {
  WooCommerceOrderPayload,
  WooCommerceOrderResult,
} from "@/types/woocommerce";

const WC_URL = process.env.WC_URL;
const WC_CONSUMER_KEY = process.env.WC_CONSUMER_KEY;
const WC_CONSUMER_SECRET = process.env.WC_CONSUMER_SECRET;

export function isWooCommerceConfigured() {
  return Boolean(WC_URL && WC_CONSUMER_KEY && WC_CONSUMER_SECRET);
}

function wooAuthHeader() {
  const token = Buffer.from(`${WC_CONSUMER_KEY}:${WC_CONSUMER_SECRET}`).toString(
    "base64",
  );
  return `Basic ${token}`;
}

/**
 * WooCommerce holds commercial truth (live price / stock) once connected; the
 * storytelling content (benefits, ingredients, FAQs) always comes from the local
 * catalog in lib/products.ts, keyed by slug, and gets merged in below.
 */
async function fetchWooLiveFields(): Promise<
  Map<string, { price: number; stockStatus: string }>
> {
  const map = new Map<string, { price: number; stockStatus: string }>();
  if (!isWooCommerceConfigured()) return map;

  try {
    const res = await fetch(
      `${WC_URL}/wp-json/wc/v3/products?per_page=50`,
      {
        headers: { Authorization: wooAuthHeader() },
        next: { revalidate: 300 },
      },
    );
    if (!res.ok) return map;
    const items: { slug: string; price: string; stock_status: string }[] =
      await res.json();
    for (const item of items) {
      map.set(item.slug, {
        price: Number(item.price),
        stockStatus: item.stock_status,
      });
    }
  } catch {
    // Network/store misconfiguration falls back silently to local pricing.
  }
  return map;
}

export async function getStoreProducts(): Promise<Product[]> {
  const live = await fetchWooLiveFields();
  const base = getAllProducts();
  if (live.size === 0) return base;

  return base.map((product) => {
    const liveFields = live.get(product.slug);
    if (!liveFields) return product;
    return {
      ...product,
      variants: product.variants.map((variant, index) =>
        index === 0 ? { ...variant, price: liveFields.price } : variant,
      ),
    };
  });
}

export async function getStoreProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  const products = await getStoreProducts();
  return products.find((p) => p.slug === slug) ?? getMockProductBySlug(slug);
}

export async function createWooOrder(
  payload: WooCommerceOrderPayload,
): Promise<WooCommerceOrderResult> {
  if (!isWooCommerceConfigured()) {
    console.info(
      "[woocommerce] WC_URL/keys not set — order captured in mock mode only.",
      { total: payload.line_items.reduce((sum, li) => sum + li.price * li.quantity, 0) },
    );
    return {
      id: `MOCK-${Date.now()}`,
      status: "processing",
      total: payload.line_items
        .reduce((sum, li) => sum + li.price * li.quantity, 0)
        .toString(),
      mock: true,
    };
  }

  const res = await fetch(`${WC_URL}/wp-json/wc/v3/orders`, {
    method: "POST",
    headers: {
      Authorization: wooAuthHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`WooCommerce order creation failed: ${text}`);
  }

  const order = await res.json();
  return { id: order.id, status: order.status, total: order.total, mock: false };
}

export function buildOrderPayload(
  shipping: ShippingDetails,
  lines: CartLine[],
  paymentMethod: "razorpay" | "cod",
  paymentMethodTitle: string,
): WooCommerceOrderPayload {
  const [firstName, ...rest] = shipping.fullName.trim().split(" ");

  return {
    payment_method: paymentMethod,
    payment_method_title: paymentMethodTitle,
    set_paid: paymentMethod === "razorpay",
    billing: {
      first_name: firstName || shipping.fullName,
      last_name: rest.join(" ") || undefined,
      address_1: shipping.addressLine1,
      address_2: shipping.addressLine2,
      city: shipping.city,
      state: shipping.state,
      postcode: shipping.pincode,
      country: "IN",
      email: shipping.email,
      phone: shipping.phone,
    },
    shipping: {
      first_name: firstName || shipping.fullName,
      address_1: shipping.addressLine1,
      address_2: shipping.addressLine2,
      city: shipping.city,
      state: shipping.state,
      postcode: shipping.pincode,
      country: "IN",
    },
    line_items: lines.map((line) => ({
      name: `${line.name} — ${line.variantLabel}`,
      quantity: line.quantity,
      price: line.price,
      subtotal: (line.price * line.quantity).toString(),
      total: (line.price * line.quantity).toString(),
    })),
  };
}
