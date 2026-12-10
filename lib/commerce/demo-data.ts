// Fictional demo data for phase 1. No real businesses, people or numbers.
import type { GstRate } from '@/lib/format';
import type { Category, Order, Product, Seller, SellerCategory } from './types';

export interface DemoState {
  categories: Category[];
  sellerCategories: SellerCategory[];
  sellers: Seller[];
  products: Product[];
  orders: Order[];
}

const categories: Category[] = [
  { id: 'cat-home', slug: 'home', name: 'Home' },
  { id: 'cat-kitchen', slug: 'kitchen', name: 'Kitchen' },
  { id: 'cat-clothing', slug: 'clothing', name: 'Clothing' },
  { id: 'cat-bath', slug: 'bath', name: 'Bath' },
];

const sellerCategories: SellerCategory[] = [
  { id: 'sc-brand', name: 'Brand' },
  { id: 'sc-maker', name: 'Maker' },
  { id: 'sc-reseller', name: 'Reseller' },
];

const sellers: Seller[] = [
  { id: 'owner', name: 'Store owner', businessName: 'Kora', sellerCategoryId: 'sc-brand', gstin: '32AAACK1234A1Z5', phone: '9847000001', status: 'approved', appliedAt: '2026-11-01T09:00:00.000Z' },
  { id: 's-loom', name: 'Meera Pillai', businessName: 'Loom & Leaf', sellerCategoryId: 'sc-maker', gstin: '32BCDPM4321K1Z2', phone: '9847000002', status: 'approved', appliedAt: '2026-11-04T10:30:00.000Z' },
  { id: 's-clay', name: 'Arjun Nair', businessName: 'Red Earth Pottery', sellerCategoryId: 'sc-maker', gstin: '32CDEPN5678L1Z9', phone: '9847000003', status: 'approved', appliedAt: '2026-11-06T11:15:00.000Z' },
  { id: 's-sree', name: 'Fathima Rahman', businessName: 'Sree Lakshmi Handloom and Home Furnishing Traders Private Limited', sellerCategoryId: 'sc-reseller', gstin: '33DEFPR9012M1Z4', phone: '9847000004', status: 'approved', appliedAt: '2026-11-09T14:00:00.000Z' },
  { id: 's-coast', name: 'Vikram Shetty', businessName: 'Coastline Linen', sellerCategoryId: 'sc-reseller', gstin: '29EFGPS3456N1Z7', phone: '9847000005', status: 'pending', appliedAt: '2026-12-08T08:45:00.000Z' },
  { id: 's-brass', name: 'Priya Das', businessName: 'Brass & Bell', sellerCategoryId: 'sc-maker', gstin: '32FGHPD7890P1Z1', phone: '9847000006', status: 'pending', appliedAt: '2026-12-09T16:20:00.000Z' },
  { id: 's-quick', name: 'Rahul Verma', businessName: 'Quick Deals Store', sellerCategoryId: 'sc-reseller', gstin: '29GHIPV2345Q1Z8', phone: '9847000007', status: 'rejected', rejectionReason: 'The GSTIN does not match the business name.', appliedAt: '2026-11-20T12:00:00.000Z' },
];

type Row = [slug: string, title: string, cat: string, seller: string, rupees: number, gst: GstRate, hsn: string, art: string, stock: number, description: string];

const rows: Row[] = [
  ['stoneware-mug', 'Stoneware mug, matte white', 'kitchen', 's-clay', 449, 5, '6912', 'mug', 24, 'Thrown by hand and glazed in a soft matte white. Holds 300 ml.'],
  ['stoneware-dinner-plate', 'Stoneware dinner plate', 'kitchen', 's-clay', 599, 5, '6912', 'plate', 18, 'A wide, shallow plate with a raw clay rim. 26 cm across.'],
  ['speckled-serving-bowl', 'Serving bowl, speckled glaze', 'kitchen', 's-clay', 899, 5, '6912', 'bowl', 9, 'Deep enough for a family curry. Safe in the microwave and dishwasher.'],
  ['cotton-tea-towels', 'Cotton tea towels, set of 2', 'kitchen', 's-loom', 349, 5, '6302', 'towel', 40, 'Woven cotton that gets softer with every wash.'],
  ['teak-spatula', 'Teak wood spatula', 'kitchen', 'owner', 249, 5, '4419', 'spoon', 60, 'Cut from a single piece of teak and finished with coconut oil.'],
  ['brass-tumbler', 'Brass water tumbler', 'kitchen', 'owner', 799, 18, '7418', 'tumbler', 15, 'Solid brass with a hand-beaten finish. Holds 250 ml.'],
  ['handwoven-cotton-throw', 'Handwoven cotton throw', 'home', 's-loom', 2499, 5, '6304', 'throw', 7, 'A light throw for cool evenings. 130 by 180 cm.'],
  ['linen-cushion-cover', 'Linen cushion cover, natural', 'home', 's-loom', 699, 5, '6304', 'cushion', 30, 'Undyed linen with a hidden zip. Fits a 45 cm cushion.'],
  ['terracotta-planter', 'Terracotta planter, small', 'home', 's-clay', 549, 5, '6913', 'planter', 22, 'Unglazed terracotta that lets roots breathe. Comes with a saucer.'],
  ['cane-storage-basket', 'Cane storage basket', 'home', 's-sree', 1199, 5, '4602', 'basket', 12, 'Woven cane with sturdy handles, for blankets or toys.'],
  ['soy-candle-clay-pot', 'Soy wax candle in a clay pot', 'home', 'owner', 649, 18, '3406', 'candle', 35, 'Burns for about 30 hours. Lightly scented with vetiver.'],
  ['coir-doormat', 'Coir doormat', 'home', 's-sree', 499, 5, '5702', 'mat', 50, 'Thick coconut fibre that holds up to the monsoon.'],
  ['indigo-cotton-kurta', 'Cotton kurta, indigo', 'clothing', 's-loom', 1499, 5, '6211', 'shirt', 20, 'Hand-dyed indigo cotton with a relaxed cut.'],
  ['relaxed-linen-shirt', 'Linen shirt, relaxed fit', 'clothing', 'owner', 1899, 5, '6205', 'shirt', 16, 'Washed linen that stays cool on warm days.'],
  ['kasavu-handloom-saree', 'Handloom cotton saree in off-white with a fine gold kasavu border and matching blouse piece', 'clothing', 's-loom', 3999, 5, '5208', 'saree', 5, 'Woven on a traditional loom. Comes with an unstitched blouse piece.'],
  ['organic-cotton-tshirt', 'Organic cotton t-shirt', 'clothing', 'owner', 799, 5, '6109', 'tshirt', 45, 'Soft organic cotton in a regular fit.'],
  ['handwoven-cotton-dupatta', 'हाथ से बुना सूती दुपट्टा', 'clothing', 's-sree', 899, 5, '6214', 'scarf', 14, 'A light handwoven cotton dupatta.'],
  ['canvas-tote', 'Canvas tote bag', 'clothing', 'owner', 449, 5, '4202', 'tote', 70, 'Heavy canvas with long handles and an inside pocket.'],
  ['cotton-bath-towel', 'Cotton bath towel', 'bath', 's-loom', 899, 5, '6302', 'towel', 26, 'Thick, absorbent cotton. 70 by 140 cm.'],
  ['neem-wood-comb', 'Neem wood comb', 'bath', 'owner', 199, 5, '9615', 'comb', 80, 'Smooth neem wood teeth that are gentle on the scalp.'],
  ['coconut-oil-soap', 'Coconut oil soap, set of 3', 'bath', 's-sree', 399, 18, '3401', 'soap', 33, 'Cold-pressed coconut oil soap. No added colour.'],
  ['cotton-hand-towel', 'Cotton hand towel', 'bath', 's-loom', 499, 5, '6302', 'towel', 28, 'A smaller towel for the washbasin. 40 by 70 cm.'],
  ['ceramic-soap-dish', 'Ceramic soap dish', 'bath', 's-clay', 349, 5, '6912', 'dish', 11, 'A ridged dish that keeps soap dry.'],
  ['bamboo-toothbrush', 'Bamboo toothbrush, pack of 4', 'bath', 'owner', 299, 18, '9603', 'brush', 0, 'Bamboo handles with soft bristles.'],
  // Added 11 Dec 2026 so the demo feels stocked.
  ['clay-chai-cups', 'Clay chai cups, set of 6', 'kitchen', 's-clay', 399, 5, '6912', 'kulhad', 48, 'Small unglazed cups for tea. Each holds about 90 ml.'],
  ['white-ceramic-vase', 'Ceramic bud vase, white', 'home', 's-clay', 599, 5, '6913', 'vase', 17, 'A slim vase for one or two stems. 22 cm tall.'],
  ['kerala-kasavu-mundu', 'Kasavu mundu', 'clothing', 's-sree', 1299, 5, '5208', 'mundu', 18, 'Off-white cotton with a gold border. 4 metres.'],
  ['coconut-hair-oil', 'Cold-pressed coconut oil', 'bath', 's-sree', 299, 5, '1513', 'bottle', 55, 'For hair and skin. 200 ml glass bottle.'],
  ['steel-tiffin-3-tier', 'Steel tiffin box, 3 tiers', 'kitchen', 's-sree', 999, 5, '7323', 'tiffin', 25, 'Food-grade stainless steel with a locking handle.'],
  ['clay-diyas-pair', 'Clay diyas, pair', 'home', 's-clay', 199, 5, '6913', 'diya', 90, 'Hand-shaped oil lamps. Reusable year after year.'],
  ['leather-kolhapuri-sandals', 'Leather sandals', 'clothing', 'owner', 1499, 5, '6403', 'sandals', 24, 'Hand-stitched leather with a cushioned sole. Sizes 6 to 10.'],
  ['natural-loofah', 'Natural loofah', 'bath', 'owner', 149, 5, '1404', 'loofah', 70, 'A dried gourd scrubber with a hanging loop.'],
  ['terracotta-water-jug', 'Terracotta water jug', 'kitchen', 's-clay', 749, 5, '6912', 'jug', 14, 'Keeps water cool without a fridge. Holds 1.5 litres.'],
  ['cotton-bedsheet-set', 'Cotton bedsheet with 2 pillow covers', 'home', 's-loom', 1799, 5, '6302', 'bedsheet', 21, 'Soft cotton for a queen bed. 230 by 250 cm.'],
  ['jute-shopping-bag', 'Jute shopping bag', 'clothing', 's-sree', 349, 5, '4202', 'jutebag', 64, 'Strong jute with cotton handles. Folds flat.'],
  ['cotton-bath-towel-pair', 'Cotton bath towels, pair', 'bath', 's-loom', 1599, 5, '6302', 'towel', 18, 'Two thick towels. 70 by 140 cm each.'],
  ['steel-kettle', 'Stainless steel kettle', 'kitchen', 'owner', 1299, 18, '7323', 'kettle', 19, 'Works on gas and induction. Holds 1.2 litres.'],
  ['handwoven-dhurrie-rug', 'Handwoven cotton dhurrie', 'home', 's-sree', 2299, 5, '5702', 'rug', 8, 'A flat-woven rug for living rooms. 120 by 180 cm.'],
  ['cotton-kurta-white', 'Cotton kurta, white', 'clothing', 's-loom', 1399, 5, '6211', 'shirt', 23, 'Plain white cotton for everyday wear.'],
  ['ceramic-soap-tray', 'Ceramic soap tray, grey', 'bath', 's-clay', 299, 5, '6912', 'dish', 27, 'A ridged tray that lets soap drain.'],
  ['cotton-napkins-set', 'Cotton table napkins, set of 3', 'kitchen', 's-loom', 449, 5, '6302', 'napkins', 36, 'Three colours, one of each. 40 by 40 cm.'],
  ['jute-floor-basket', 'Jute floor basket, large', 'home', 's-sree', 899, 5, '4602', 'basket', 15, 'Tall enough for laundry or rolled towels.'],
  ['linen-scarf-rose', 'Linen scarf, dusty rose', 'clothing', 's-loom', 899, 5, '6214', 'scarf', 19, 'Light washed linen with fringed ends.'],
  ['sandalwood-soap', 'Sandalwood soap, set of 3', 'bath', 'owner', 449, 18, '3401', 'soap', 45, 'Mild soap with sandalwood oil.'],
  ['stoneware-side-plate', 'Stoneware side plate', 'kitchen', 's-clay', 399, 5, '6912', 'plate', 30, 'A smaller plate for snacks and sweets. 19 cm across.'],
  ['linen-cushion-indigo', 'Linen cushion cover, indigo', 'home', 's-loom', 749, 5, '6304', 'cushion', 26, 'Indigo-dyed linen with a hidden zip. Fits a 45 cm cushion.'],
  ['cotton-tshirt-pack', 'Cotton t-shirts, pack of 2', 'clothing', 'owner', 1199, 5, '6109', 'tshirt', 38, 'Two plain t-shirts in a regular fit.'],
  ['wooden-wide-comb', 'Wide-tooth wooden comb', 'bath', 's-sree', 179, 5, '9615', 'comb', 52, 'For untangling wet or curly hair.'],
  ['brass-serving-spoon', 'Brass serving spoon', 'kitchen', 'owner', 549, 18, '7418', 'spoon', 22, 'A long-handled spoon for rice and dal.'],
  ['beeswax-candle-tin', 'Beeswax candle', 'home', 'owner', 549, 18, '3406', 'candle', 40, 'Pure beeswax with a cotton wick. Unscented.'],
  ['canvas-tote-large', 'Canvas tote, large', 'clothing', 's-sree', 649, 5, '4202', 'tote', 41, 'Wide enough for a laptop and groceries.'],
  ['bamboo-toothbrush-2', 'Bamboo toothbrush, pack of 2', 'bath', 's-sree', 179, 18, '9603', 'brush', 60, 'Bamboo handles with medium bristles.'],
];

const HIDDEN = new Set(['ceramic-soap-dish']);

const products: Product[] = rows.map(([slug, title, cat, seller, rupees, gst, hsn, art, stock, description], i) => ({
  id: `p-${i + 1}`,
  slug,
  title,
  description,
  categoryId: `cat-${cat}`,
  sellerId: seller,
  pricePaise: rupees * 100,
  gstRate: gst,
  hsn,
  images: [{ src: `/img/p/${art}.svg`, alt: title }],
  stock,
  hidden: HIDDEN.has(slug),
}));

const price = (slug: string) => products.find((p) => p.slug === slug)!;
const item = (slug: string, qty: number) => ({ productId: price(slug).id, qty, unitPricePaise: price(slug).pricePaise });

const orders: Order[] = [
  { id: 'KO-1001', sellerId: 's-clay', items: [item('stoneware-mug', 2), item('stoneware-dinner-plate', 2)], status: 'delivered', placedAt: '2026-12-01T10:12:00.000Z', customerName: 'Anil Kumar', pincode: '682001' },
  { id: 'KO-1002', sellerId: 's-loom', items: [item('handwoven-cotton-throw', 1)], status: 'shipped', placedAt: '2026-12-05T13:40:00.000Z', customerName: 'Divya Raj', pincode: '695001' },
  { id: 'KO-1003', sellerId: 'owner', items: [item('brass-tumbler', 4)], status: 'placed', placedAt: '2026-12-09T09:05:00.000Z', customerName: 'Sanjay Menon', pincode: '673001' },
  { id: 'KO-1004', sellerId: 's-sree', items: [item('cane-storage-basket', 1), item('coir-doormat', 2)], status: 'placed', placedAt: '2026-12-09T18:22:00.000Z', customerName: 'Lakshmi Iyer', pincode: '600004' },
  { id: 'KO-1005', sellerId: 's-loom', items: [item('indigo-cotton-kurta', 1), item('cotton-bath-towel', 2)], status: 'delivered', placedAt: '2026-11-28T11:00:00.000Z', customerName: 'Joseph Mathew', pincode: '686001' },
  { id: 'KO-1006', sellerId: 'owner', items: [item('relaxed-linen-shirt', 1)], status: 'cancelled', placedAt: '2026-12-03T15:30:00.000Z', customerName: 'Neha Gupta', pincode: '560001' },
  { id: 'KO-1007', sellerId: 's-clay', items: [item('terracotta-planter', 3)], status: 'shipped', placedAt: '2026-12-07T08:50:00.000Z', customerName: 'Rohit Pillai', pincode: '680001' },
  { id: 'KO-1008', sellerId: 'owner', items: [item('soy-candle-clay-pot', 2), item('canvas-tote', 1)], status: 'placed', placedAt: '2026-12-10T07:15:00.000Z', customerName: 'Ayesha Khan', pincode: '682020' },
];

export function seed(): DemoState {
  return structuredClone({ categories, sellerCategories, sellers, products, orders });
}
