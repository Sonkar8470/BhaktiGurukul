import type { ProductDto } from "@/api/index";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";
import gitaImg from "@/assets/book-bhagavad-gita.jpg";
import upanishadsImg from "@/assets/book-upanishads.jpg";
import devotionImg from "@/assets/book-devotion.jpg";
import mindfulnessImg from "@/assets/book-mindfulness.jpg";
import krishnaImg from "@/assets/gita-series-cover.jpg";
import mahabharataImg from "@/assets/video-thumb-3.jpg";
import journalImg from "@/assets/blog-gratitude-journal.jpg";
import candlesImg from "@/assets/course-foundations-meditation.jpg";

export interface Product {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string | null;
  price: number;
  /** Price before a discount. Left out when the product is not on sale. */
  oldPrice?: number;
  /** Samples only fill the page. They cannot be ordered. */
  isSample?: boolean;
}

export const toProduct = (dto: ProductDto): Product => ({
  id: dto.id,
  title: dto.title,
  description: dto.description,
  category: dto.category,
  image: resolveAssetUrl(dto.cover_image_url) ?? null,
  price: Number(dto.price_inr),
  oldPrice: dto.old_price_inr ? Number(dto.old_price_inr) : undefined,
});

/** Counts in whole paise, so prices like 499.10 add up exactly. */
export const cartTotal = (lines: { product: Product; quantity: number }[]) =>
  lines.reduce((sum, { product, quantity }) => sum + Math.round(product.price * 100) * quantity, 0) / 100;

/** Shown until products are published in the admin panel. */
export const sampleProducts: Product[] = [
  { id: "bhagavad-gita", title: "Bhagavad Gita", description: "Timeless wisdom of the ages", category: "Scriptures", image: gitaImg, price: 499, oldPrice: 699, isSample: true },
  { id: "essence-of-upanishads", title: "Essence of Upanishads", description: "The heart of the Upanishads, explained simply", category: "Scriptures", image: upanishadsImg, price: 399, isSample: true },
  { id: "krishna-and-arjuna", title: "Krishna and Arjuna", description: "The friendship behind the Gita, retold for children", category: "Storybooks", image: krishnaImg, price: 249, oldPrice: 349, isSample: true },
  { id: "tales-of-the-mahabharata", title: "Tales of the Mahabharata", description: "Stories of courage, duty and dharma", category: "Storybooks", image: mahabharataImg, price: 299, isSample: true },
  { id: "path-of-devotion", title: "The Path of Devotion", description: "A journey to divine love", category: "Daily Practice", image: devotionImg, price: 299, oldPrice: 399, isSample: true },
  { id: "mindfulness-and-meditation", title: "Mindfulness & Meditation", description: "A practical guide to inner calm", category: "Daily Practice", image: mindfulnessImg, price: 349, isSample: true },
  { id: "gratitude-journal", title: "Gratitude Journal", description: "A page a day to notice what is good", category: "Daily Practice", image: journalImg, price: 199, oldPrice: 249, isSample: true },
  { id: "meditation-candle-set", title: "Meditation Candle Set", description: "Candles for a quiet corner at home", category: "Daily Practice", image: candlesImg, price: 449, isSample: true },
];
