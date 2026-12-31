/**
 * The one example product used in every demonstration on the site.
 * It is sample data, and the pages say so. Fees are examples, not quotes of any platform's rates.
 */
export const product = {
  name: "Studio headphones, black",
  sku: "ALP-0417",
  image: "/images/product-headphones.jpg",
  cost: 62,
  delivery: 4.2,
  margin: 0.22,
  stock: 48,
};

export type Channel = { id: string; name: string; logo: string; fee: number };

export const channels: Channel[] = [
  { id: "shopify", name: "Shopify", logo: "/Shopify.png", fee: 0.03 },
  { id: "ebay", name: "eBay", logo: "/Ebay.png", fee: 0.13 },
  { id: "onbuy", name: "OnBuy", logo: "/OnBuy.png", fee: 0.09 },
  { id: "amazon", name: "Amazon", logo: "/amazon-logo-amazon-icon-transparent-free-png.webp", fee: 0.15 },
];

/** Pricing rule: cover cost and delivery, leave room for the channel fee and margin, end in .99. */
export const priceFor = (cost: number, fee: number) =>
  Math.floor((cost + product.delivery) / (1 - fee - product.margin)) + 0.99;

export const profitFor = (cost: number, fee: number) => {
  const price = priceFor(cost, fee);
  return price - price * fee - cost - product.delivery;
};

export const pounds = (n: number) => `£${n.toFixed(2)}`;
