/**
 * The example products in the demonstrations. They are sample data, and the pages say so.
 * Fees are examples, not quotes of any platform's rates.
 */
const terms = { delivery: 4.2, margin: 0.22, stock: 48 };
/** One product per demonstration, so no two of them show the same thing. */
export const shelf = {
  trainers: { name: "Canvas trainers, sky blue", sku: "ALP-0318", image: "/images/product-trainers.webp", cost: 34 },
  camera: { name: "Compact camera, slate", sku: "ALP-0526", image: "/images/product-camera.webp", cost: 96 },
  lamp: { name: "Dome desk lamp, lilac", sku: "ALP-0231", image: "/images/product-lamp.webp", cost: 27 },
  bag: { name: "Everyday handbag, sage", sku: "ALP-0644", image: "/images/product-handbag.webp", cost: 41 },
  speaker: { name: "Shelf speaker, ice blue", sku: "ALP-0418", image: "/images/product-speaker.webp", cost: 88 },
} as const;

/** The product followed from supplier file to order in the production line. */
export const product = {
  name: "Studio headphones, black",
  sku: "ALP-0417",
  cost: 62,
  ...terms,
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
