export type ProductCategory = {
  id: string;
  title: string;
  imageSrc: string;
};

/** Ảnh trong `public/images/products/categories/` — tên file khớp với repo hiện tại */
export const productCategories: ProductCategory[] = [
  {
    id: "fresh-produce",
    title: "Fresh Produce",
    imageSrc: "/images/products/categories/fresh_produce.jpg",
  },
  {
    id: "meat-poultry",
    title: "Meat & Poultry",
    imageSrc: "/images/products/categories/meat_poultry.jpg",
  },
  {
    id: "seafood",
    title: "Seafood",
    imageSrc: "/images/products/categories/seafood.jpg",
  },
  {
    id: "dairy-eggs",
    title: "Dairy & Eggs",
    imageSrc: "/images/products/categories/dairy_eggs.jpg",
  },
  {
    id: "frozen",
    title: "Frozen Foods",
    imageSrc: "/images/products/categories/frozen_foods.jpg",
  },
  {
    id: "bakery-grains",
    title: "Bakery & Grains",
    imageSrc: "/images/products/categories/bakery_grains.jpg",
  },
  {
    id: "beverages",
    title: "Beverages",
    imageSrc: "/images/products/categories/beverages.jpg",
  },
];

export const productCategoriesHeading = {
  title: "Our Products",
};

export type FeaturedSupplyItem = {
  id: string;
  name: string;
  imageSrc: string;
  shortDescription: string;
  price: number;
  storage: string;
  moq: string;
  origin: string;
  leadTime: string;
};

export const featuredSupplyHeading = {
  title: "Featured Supply",
  subtitle: "High demand items available for bulk",
};

export const featuredSupplyItems: FeaturedSupplyItem[] = [
  {
    id: "seller-1",
    name: "Hass Avocados (Premium)",
    imageSrc: "/images/products/topseller/seller_1.jpg",
    shortDescription: "Consistent sizing, ideal for guacamole and slicing.",
    price: 12.8,
    storage: "5C - 8C",
    moq: "50 kg",
    origin: "Thailand",
    leadTime: "5 days",
  },
  {
    id: "seller-2",
    name: "Giant tiger prawn (Premium)",
    imageSrc: "/images/products/topseller/seller_2.jpg",
    shortDescription: "Clean cut finish, suitable for salad and sushi prep.",
    price: 19.6,
    storage: "5C - 8C",
    moq: "50 kg",
    origin: "Vietnam",
    leadTime: "2 days",
  },
  {
    id: "seller-3",
    name: "Kobe beef (Premium)",
    imageSrc: "/images/products/topseller/seller_3.jpg",
    shortDescription: "Export quality grade with reliable weekly supply.",
    price: 32.4,
    storage: "5C - 8C",
    moq: "50 kg",
    origin: "New Zealand",
    leadTime: "3 days",
  },
  {
    id: "seller-4",
    name: "Nutritious nuts (Premium)",
    imageSrc: "/images/products/topseller/seller_4.jpg",
    shortDescription: "Smooth texture, perfect for puree and slicing.",
    price: 15.2,
    storage: "5C - 8C",
    moq: "50 kg",
    origin: "United States",
    leadTime: "7 days",
  },
];

export type CatalogProduct = {
  id: string;
  categoryId: ProductCategory["id"];
  name: string;
  supplier: string;
  unit: string;
  price: number;
  discountPercent: number;
  /** Lịch nhập hàng / khung giờ nhận hàng (hiển thị như ngày giờ nhập) */
  importTime: string;
  /** ISO datetime string used for sorting (newest/oldest). Optional: generated when missing. */
  importedAt?: string;
  /** Số lượt bán (popularity). Optional: generated when missing. */
  soldCount?: number;
  /** Điểm đánh giá 1..5. Optional: generated when missing. */
  rating?: number;
  /** Tổng lượt đánh giá. Optional: generated when missing. */
  ratingCount?: number;
  /** Hạn sử dụng / thời hạn bảo quản */
  expiryTime: string;
  usage: string;
  description: string;
  images: string[];
  /** Tồn kho ước tính (đơn vị theo unit); nếu không khai báo sẽ suy ra demo */
  stockQuantity?: number;
  /** SKU hiển thị */
  sku?: string;
  /** Đơn hàng tối thiểu (bán sỉ) */
  moq?: string;
  /** Xuất xứ */
  origin?: string;
  /** Bảo quản / nhiệt độ */
  storage?: string;
};

export const productsCategoryHeading = {
  title: "Products Category",
  subtitle:
    "Browse products by category, review details, and add items to your cart quickly.",
};

export const catalogProducts: CatalogProduct[] = [
  {
    id: "fresh-gala-apple",
    categoryId: "fresh-produce",
    name: "Fresh Gala Apple",
    supplier: "Green Orchard Co.",
    unit: "1 kg",
    price: 6.8,
    discountPercent: 30,
    importTime: "06:30 AM, Monday",
    expiryTime: "10 days after receiving",
    usage: "Salads, juices, bakery filling, hotel buffet fruit station.",
    description:
      "Premium red gala apples with crisp texture and balanced sweetness, selected for food-service consistency.",
    images: [
      "https://images.pexels.com/photos/1510392/pexels-photo-1510392.jpeg",
      "https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg",
      "https://images.pexels.com/photos/209439/pexels-photo-209439.jpeg",
    ],
  },
  {
    id: "fresh-romaine-lettuce",
    categoryId: "fresh-produce",
    name: "Romaine Lettuce",
    supplier: "Valley Fresh Farm",
    unit: "1 kg",
    price: 4.2,
    discountPercent: 0,
    importTime: "05:45 AM, Tuesday",
    expiryTime: "6 days after receiving",
    usage: "Caesar salad, wraps, sandwich base, quick chilled plating.",
    description:
      "Hydro-cooled romaine with crunchy leaves, ideal for restaurants needing reliable daily prep quality.",
    images: [
      "https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg",
      "https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg",
      "https://images.pexels.com/photos/257816/pexels-photo-257816.jpeg",
    ],
  },
  {
    id: "meat-chicken-breast",
    categoryId: "meat-poultry",
    name: "Boneless Chicken Breast",
    supplier: "Golden Poultry Ltd.",
    unit: "1 kg",
    price: 8.5,
    discountPercent: 50,
    importTime: "03:30 AM, Daily",
    expiryTime: "5 days chilled / 8 months frozen",
    usage: "Grill menu, meal prep, soups, and marinated ready-to-cook packs.",
    description:
      "Trimmed boneless chicken breast with low fat ratio and stable sizing for commercial kitchens.",
    images: [
      "https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg",
      "https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-361184.jpeg",
      "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg",
    ],
  },
  {
    id: "meat-beef-striploin",
    categoryId: "meat-poultry",
    name: "Beef Striploin",
    supplier: "Highland Meat Imports",
    unit: "1 kg",
    price: 18.9,
    discountPercent: 20,
    importTime: "04:10 AM, Wednesday",
    expiryTime: "12 days vacuum sealed",
    usage: "Steak cuts, hot plate service, pan searing and premium burger blend.",
    description:
      "Marbled striploin from grain-fed cattle, vacuum packed and portion-ready for chefs.",
    images: [
      "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg",
      "https://images.pexels.com/photos/299348/pexels-photo-299348.jpeg",
      "https://images.pexels.com/photos/65174/pexels-photo-65174.jpeg",
    ],
  },
  {
    id: "seafood-salmon-fillet",
    categoryId: "seafood",
    name: "Atlantic Salmon Fillet",
    supplier: "Blue Ocean Seafood",
    unit: "1 kg",
    price: 22.4,
    discountPercent: 30,
    importTime: "02:50 AM, Thursday",
    expiryTime: "4 days chilled",
    usage: "Sashimi-grade dishes, oven bake, pan-seared mains and poke bowls.",
    description:
      "Skin-on fillets trimmed to chef-ready portions with bright color and clean ocean flavor.",
    images: [
      "https://images.pexels.com/photos/3296390/pexels-photo-3296390.jpeg",
      "https://images.pexels.com/photos/365459/pexels-photo-365459.jpeg",
      "https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg",
    ],
  },
  {
    id: "seafood-shrimp-xl",
    categoryId: "seafood",
    name: "XL White Shrimp",
    supplier: "Delta Aqua Partners",
    unit: "1 kg",
    price: 14.7,
    discountPercent: 0,
    importTime: "01:40 AM, Daily",
    expiryTime: "18 months frozen",
    usage: "Stir fry, tempura, BBQ skewers and seafood platters.",
    description:
      "Deveined and cleaned XL shrimp with stable size count, ideal for fast prep in high-volume kitchens.",
    images: [
      "https://images.pexels.com/photos/724992/pexels-photo-724992.jpeg",
      "https://images.pexels.com/photos/725997/pexels-photo-725997.jpeg",
      "https://images.pexels.com/photos/566344/pexels-photo-566344.jpeg",
    ],
  },
  {
    id: "dairy-greek-yogurt",
    categoryId: "dairy-eggs",
    name: "Greek Yogurt Unsweetened",
    supplier: "Fresh Dairy Hub",
    unit: "1 kg",
    price: 7.1,
    discountPercent: 30,
    importTime: "07:15 AM, Monday",
    expiryTime: "21 days refrigerated",
    usage: "Breakfast menu, smoothies, healthy sauces and dessert topping.",
    description:
      "Thick texture yogurt with high protein profile, suited for both hot kitchen and bakery production.",
    images: [
      "https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg",
      "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg",
      "https://images.pexels.com/photos/5946721/pexels-photo-5946721.jpeg",
    ],
  },
  {
    id: "dairy-free-range-eggs",
    categoryId: "dairy-eggs",
    name: "Free-range Chicken Eggs",
    supplier: "Sunrise Farm Eggs",
    unit: "30 eggs tray",
    price: 9.3,
    discountPercent: 0,
    importTime: "06:00 AM, Daily",
    expiryTime: "28 days from packing date",
    usage: "Baking, breakfast station, sauces, and protein-focused dishes.",
    description:
      "Uniform shell quality eggs from controlled farms, packed for low breakage transport.",
    images: [
      "https://images.pexels.com/photos/162712/egg-white-food-protein-162712.jpeg",
      "https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg",
      "https://images.pexels.com/photos/6294246/pexels-photo-6294246.jpeg",
    ],
  },
  {
    id: "frozen-french-fries",
    categoryId: "frozen",
    name: "Frozen French Fries",
    supplier: "Polar Foods Trading",
    unit: "2.5 kg bag",
    price: 11.6,
    discountPercent: 50,
    importTime: "08:40 AM, Friday",
    expiryTime: "18 months frozen",
    usage: "Fast food combos, side dishes, takeout packs, buffet station.",
    description:
      "Pre-cut potato fries with quick fry coating, helping keep texture crisp for delivery operations.",
    images: [
      "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg",
      "https://images.pexels.com/photos/1893555/pexels-photo-1893555.jpeg",
      "https://images.pexels.com/photos/4109233/pexels-photo-4109233.jpeg",
    ],
  },
  {
    id: "frozen-mixed-berries",
    categoryId: "frozen",
    name: "Frozen Mixed Berries",
    supplier: "Nordic Cold Chain",
    unit: "1 kg",
    price: 10.2,
    discountPercent: 20,
    importTime: "07:30 AM, Tuesday",
    expiryTime: "24 months frozen",
    usage: "Smoothie bar, pastry filling, yogurts, and breakfast bowls.",
    description:
      "IQF berry blend of strawberry, blueberry, and raspberry for stable color and flavor year-round.",
    images: [
      "https://images.pexels.com/photos/70862/pexels-photo-70862.jpeg",
      "https://images.pexels.com/photos/89778/strawberries-frisch-ripe-sweet-89778.jpeg",
      "https://images.pexels.com/photos/8382/pexels-photo.jpg",
    ],
  },
  {
    id: "bakery-sourdough-loaf",
    categoryId: "bakery-grains",
    name: "Sourdough Bread Loaf",
    supplier: "Urban Bakery Studio",
    unit: "1 loaf",
    price: 4.9,
    discountPercent: 30,
    importTime: "05:20 AM, Daily",
    expiryTime: "3 days ambient / 7 days chilled",
    usage: "Sandwiches, breakfast toast, canapé and table bread service.",
    description:
      "Slow-fermented sourdough with open crumb structure and balanced acidity, baked fresh for horeca use.",
    images: [
      "https://images.pexels.com/photos/2434/bread-food-healthy-breakfast.jpg",
      "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg",
      "https://images.pexels.com/photos/461060/pexels-photo-461060.jpeg",
    ],
  },
  {
    id: "bakery-oat-granola",
    categoryId: "bakery-grains",
    name: "Oat Granola Mix",
    supplier: "Whole Grain Partners",
    unit: "1 kg",
    price: 7.8,
    discountPercent: 0,
    importTime: "09:10 AM, Monday",
    expiryTime: "6 months sealed",
    usage: "Breakfast buffet, parfait toppings, snack jars and bakery add-ons.",
    description:
      "Oven-baked oats with nuts and seeds, designed for easy portioning and clean label menus.",
    images: [
      "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg",
      "https://images.pexels.com/photos/704569/pexels-photo-704569.jpeg",
      "https://images.pexels.com/photos/216951/pexels-photo-216951.jpeg",
    ],
  },
  {
    id: "beverages-orange-juice",
    categoryId: "beverages",
    name: "Cold Pressed Orange Juice",
    supplier: "Citrus Press Co.",
    unit: "1 L",
    price: 5.6,
    discountPercent: 50,
    importTime: "06:50 AM, Daily",
    expiryTime: "7 days refrigerated",
    usage: "Breakfast beverage line, mocktails, marinades and sauce bases.",
    description:
      "Freshly pressed orange juice with no added sugar, packed for cafe and hotel service stations.",
    images: [
      "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg",
      "https://images.pexels.com/photos/616833/pexels-photo-616833.jpeg",
      "https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg",
    ],
  },
  {
    id: "beverages-arabica-beans",
    categoryId: "beverages",
    name: "Arabica Coffee Beans",
    supplier: "Mountain Roast House",
    unit: "1 kg",
    price: 15.5,
    discountPercent: 0,
    importTime: "11:20 AM, Thursday",
    expiryTime: "12 months sealed",
    usage: "Espresso bar, drip coffee service, and signature beverage recipes.",
    description:
      "Medium roast arabica blend with chocolate-citrus notes, crafted for consistent extraction in commercial machines.",
    images: [
      "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg",
      "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
      "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg",
    ],
  },
  {
    id: "fresh-pear-pack",
    categoryId: "fresh-produce",
    name: "Fresh Pear Pack",
    supplier: "Green Orchard Co.",
    unit: "1 kg",
    price: 5.9,
    discountPercent: 15,
    importTime: "06:20 AM, Tuesday",
    expiryTime: "9 days after receiving",
    usage: "Salad bars, desserts, smoothies, and fruit cups.",
    description: "Juicy pears with uniform sizing for daily horeca prep lines.",
    images: [
      "https://images.pexels.com/photos/568471/pexels-photo-568471.jpeg",
      "https://images.pexels.com/photos/4113822/pexels-photo-4113822.jpeg",
      "https://images.pexels.com/photos/65174/pexels-photo-65174.jpeg",
    ],
  },
  {
    id: "fresh-baby-spinach",
    categoryId: "fresh-produce",
    name: "Baby Spinach",
    supplier: "Valley Fresh Farm",
    unit: "500 g",
    price: 3.6,
    discountPercent: 0,
    importTime: "05:30 AM, Daily",
    expiryTime: "5 days after receiving",
    usage: "Smoothies, omelets, salads, and pasta finishing.",
    description: "Tender washed baby spinach leaves packed for quick usage.",
    images: [
      "https://images.pexels.com/photos/2329440/pexels-photo-2329440.jpeg",
      "https://images.pexels.com/photos/1656666/pexels-photo-1656666.jpeg",
      "https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg",
    ],
  },
  {
    id: "fresh-ripe-mango",
    categoryId: "fresh-produce",
    name: "Ripe Mango",
    supplier: "Tropic Harvest VN",
    unit: "1 kg",
    price: 6.3,
    discountPercent: 20,
    importTime: "07:10 AM, Monday",
    expiryTime: "7 days after receiving",
    usage: "Desserts, fruit tea, smoothies, and tropical sauces.",
    description: "Sweet ripe mango with stable brix level for beverage chains.",
    images: [
      "https://images.pexels.com/photos/918643/pexels-photo-918643.jpeg",
      "https://images.pexels.com/photos/2294471/pexels-photo-2294471.jpeg",
      "https://images.pexels.com/photos/2294477/pexels-photo-2294477.jpeg",
    ],
  },
  {
    id: "fresh-broccoli-florets",
    categoryId: "fresh-produce",
    name: "Broccoli Florets",
    supplier: "Highland Vegetables",
    unit: "1 kg",
    price: 4.8,
    discountPercent: 0,
    importTime: "04:50 AM, Wednesday",
    expiryTime: "6 days after receiving",
    usage: "Stir-fry menu, steamed sides, and healthy bowl sets.",
    description: "Pre-trimmed florets with consistent stalk ratio for batch cooking.",
    images: [
      "https://images.pexels.com/photos/47347/broccoli-vegetable-food-healthy-47347.jpeg",
      "https://images.pexels.com/photos/1656664/pexels-photo-1656664.jpeg",
      "https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg",
    ],
  },
  {
    id: "fresh-cherry-tomato",
    categoryId: "fresh-produce",
    name: "Cherry Tomato",
    supplier: "SunField Hydroponics",
    unit: "1 kg",
    price: 5.1,
    discountPercent: 10,
    importTime: "05:15 AM, Thursday",
    expiryTime: "8 days after receiving",
    usage: "Salads, pasta garnish, pizza topping, and skewers.",
    description: "Bright cherry tomatoes with balanced acidity for kitchen plating.",
    images: [
      "https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg",
      "https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg",
      "https://images.pexels.com/photos/257816/pexels-photo-257816.jpeg",
    ],
  },
  {
    id: "fresh-japanese-cucumber",
    categoryId: "fresh-produce",
    name: "Japanese Cucumber",
    supplier: "East Farm Produce",
    unit: "1 kg",
    price: 3.9,
    discountPercent: 0,
    importTime: "06:00 AM, Friday",
    expiryTime: "7 days after receiving",
    usage: "Pickles, fresh salads, sushi sets, and infused water.",
    description: "Long seed-light cucumbers ideal for slicing and cold prep.",
    images: [
      "https://images.pexels.com/photos/2329440/pexels-photo-2329440.jpeg",
      "https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg",
      "https://images.pexels.com/photos/257816/pexels-photo-257816.jpeg",
    ],
  },
  {
    id: "meat-turkey-thigh",
    categoryId: "meat-poultry",
    name: "Turkey Thigh",
    supplier: "Golden Poultry Ltd.",
    unit: "1 kg",
    price: 10.8,
    discountPercent: 25,
    importTime: "03:50 AM, Monday",
    expiryTime: "6 days chilled",
    usage: "Roast menu, deli slicing, and braised dishes.",
    description: "Boned turkey thigh cut for high-yield slow-cook operations.",
    images: [
      "https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-361184.jpeg",
      "https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg",
      "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg",
    ],
  },
  {
    id: "meat-pork-belly-slab",
    categoryId: "meat-poultry",
    name: "Pork Belly Slab",
    supplier: "Prime Pork Export",
    unit: "1 kg",
    price: 12.4,
    discountPercent: 0,
    importTime: "02:30 AM, Tuesday",
    expiryTime: "7 days vacuum packed",
    usage: "BBQ, braising, crispy pork and ramen topping.",
    description: "Balanced fat-meat layers for reliable texture after cooking.",
    images: [
      "https://images.pexels.com/photos/65175/pexels-photo-65175.jpeg",
      "https://images.pexels.com/photos/299348/pexels-photo-299348.jpeg",
      "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg",
    ],
  },
  {
    id: "meat-lamb-rack",
    categoryId: "meat-poultry",
    name: "Lamb Rack",
    supplier: "Southern Meat Co.",
    unit: "1 kg",
    price: 24.6,
    discountPercent: 30,
    importTime: "03:10 AM, Thursday",
    expiryTime: "10 days vacuum packed",
    usage: "Fine dining mains, roast stations and premium platters.",
    description: "French-trimmed lamb rack with uniform bone length and marbling.",
    images: [
      "https://images.pexels.com/photos/65174/pexels-photo-65174.jpeg",
      "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg",
      "https://images.pexels.com/photos/299348/pexels-photo-299348.jpeg",
    ],
  },
  {
    id: "meat-duck-breast",
    categoryId: "meat-poultry",
    name: "Duck Breast",
    supplier: "Farmhouse Poultry",
    unit: "1 kg",
    price: 16.2,
    discountPercent: 0,
    importTime: "04:00 AM, Wednesday",
    expiryTime: "6 days chilled",
    usage: "Pan-seared specials, smoked cuts and fusion dishes.",
    description: "Skin-on duck breast trimmed and packed for chef-ready portions.",
    images: [
      "https://images.pexels.com/photos/3338537/pexels-photo-3338537.jpeg",
      "https://images.pexels.com/photos/65175/pexels-photo-65175.jpeg",
      "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg",
    ],
  },
  {
    id: "meat-beef-mince-lean",
    categoryId: "meat-poultry",
    name: "Lean Beef Mince",
    supplier: "Highland Meat Imports",
    unit: "1 kg",
    price: 11.9,
    discountPercent: 10,
    importTime: "05:40 AM, Friday",
    expiryTime: "4 days chilled",
    usage: "Bolognese, burger patties, tacos and meatballs.",
    description: "85/15 lean mince blend with controlled grind for stable texture.",
    images: [
      "https://images.pexels.com/photos/65175/pexels-photo-65175.jpeg",
      "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg",
      "https://images.pexels.com/photos/65174/pexels-photo-65174.jpeg",
    ],
  },
  {
    id: "meat-chicken-wings",
    categoryId: "meat-poultry",
    name: "Chicken Wings",
    supplier: "Golden Poultry Ltd.",
    unit: "1 kg",
    price: 6.9,
    discountPercent: 0,
    importTime: "03:00 AM, Daily",
    expiryTime: "5 days chilled / 8 months frozen",
    usage: "Fried chicken menu, BBQ wings and combo platters.",
    description: "Joint-cut chicken wings sorted by size for fryer efficiency.",
    images: [
      "https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg",
      "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg",
      "https://images.pexels.com/photos/725997/pexels-photo-725997.jpeg",
    ],
  },
  {
    id: "seafood-squid-tube",
    categoryId: "seafood",
    name: "Cleaned Squid Tube",
    supplier: "Blue Ocean Seafood",
    unit: "1 kg",
    price: 13.6,
    discountPercent: 20,
    importTime: "02:20 AM, Monday",
    expiryTime: "12 months frozen",
    usage: "Fried calamari, grilled skewers and seafood stir-fry.",
    description: "Uniform cleaned squid tubes for quick slicing and coating.",
    images: [
      "https://images.pexels.com/photos/3296390/pexels-photo-3296390.jpeg",
      "https://images.pexels.com/photos/724992/pexels-photo-724992.jpeg",
      "https://images.pexels.com/photos/725997/pexels-photo-725997.jpeg",
    ],
  },
  {
    id: "seafood-black-mussels",
    categoryId: "seafood",
    name: "Black Mussels",
    supplier: "Delta Aqua Partners",
    unit: "1 kg",
    price: 9.7,
    discountPercent: 0,
    importTime: "01:30 AM, Thursday",
    expiryTime: "2 days live chilled",
    usage: "Steamed mussels, pasta toppings, and seafood broth.",
    description: "Graded black mussels packed under cold chain for freshness.",
    images: [
      "https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg",
      "https://images.pexels.com/photos/725997/pexels-photo-725997.jpeg",
      "https://images.pexels.com/photos/724992/pexels-photo-724992.jpeg",
    ],
  },
  {
    id: "seafood-tuna-loin",
    categoryId: "seafood",
    name: "Yellowfin Tuna Loin",
    supplier: "Ocean Prime Catch",
    unit: "1 kg",
    price: 19.8,
    discountPercent: 30,
    importTime: "02:45 AM, Tuesday",
    expiryTime: "3 days chilled",
    usage: "Steak grilling, sashimi slicing, and premium poke bowls.",
    description: "Center-cut tuna loins with dense texture and vivid red color.",
    images: [
      "https://images.pexels.com/photos/365459/pexels-photo-365459.jpeg",
      "https://images.pexels.com/photos/3296390/pexels-photo-3296390.jpeg",
      "https://images.pexels.com/photos/566344/pexels-photo-566344.jpeg",
    ],
  },
  {
    id: "seafood-sea-scallops",
    categoryId: "seafood",
    name: "Sea Scallops",
    supplier: "Blue Ocean Seafood",
    unit: "1 kg",
    price: 27.5,
    discountPercent: 0,
    importTime: "01:50 AM, Wednesday",
    expiryTime: "10 months frozen",
    usage: "Pan-seared mains, risotto toppings and canape service.",
    description: "Dry-packed scallops selected for high caramelization results.",
    images: [
      "https://images.pexels.com/photos/566344/pexels-photo-566344.jpeg",
      "https://images.pexels.com/photos/3296390/pexels-photo-3296390.jpeg",
      "https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg",
    ],
  },
  {
    id: "seafood-crab-meat",
    categoryId: "seafood",
    name: "Pasteurized Crab Meat",
    supplier: "Delta Aqua Partners",
    unit: "500 g",
    price: 16.9,
    discountPercent: 15,
    importTime: "03:25 AM, Friday",
    expiryTime: "8 months chilled",
    usage: "Crab cakes, salads, sushi rolls and creamy soups.",
    description: "Hand-picked crab meat with low shell ratio for premium recipes.",
    images: [
      "https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg",
      "https://images.pexels.com/photos/725997/pexels-photo-725997.jpeg",
      "https://images.pexels.com/photos/566344/pexels-photo-566344.jpeg",
    ],
  },
  {
    id: "seafood-basa-fillet",
    categoryId: "seafood",
    name: "Basa Fillet",
    supplier: "River Delta Foods",
    unit: "1 kg",
    price: 8.3,
    discountPercent: 0,
    importTime: "02:10 AM, Daily",
    expiryTime: "12 months frozen",
    usage: "Fish and chips, pan-fry sets, and curry dishes.",
    description: "Skinless boneless basa fillets suitable for high-volume service.",
    images: [
      "https://images.pexels.com/photos/3296390/pexels-photo-3296390.jpeg",
      "https://images.pexels.com/photos/365459/pexels-photo-365459.jpeg",
      "https://images.pexels.com/photos/566345/pexels-photo-566345.jpeg",
    ],
  },
  {
    id: "dairy-mozzarella-block",
    categoryId: "dairy-eggs",
    name: "Mozzarella Block",
    supplier: "Fresh Dairy Hub",
    unit: "1 kg",
    price: 12.1,
    discountPercent: 20,
    importTime: "07:40 AM, Wednesday",
    expiryTime: "45 days refrigerated",
    usage: "Pizza topping, gratin dishes, and sandwich melts.",
    description: "Low-moisture mozzarella with good stretch and browning profile.",
    images: [
      "https://images.pexels.com/photos/4109946/pexels-photo-4109946.jpeg",
      "https://images.pexels.com/photos/5946721/pexels-photo-5946721.jpeg",
      "https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg",
    ],
  },
  {
    id: "dairy-cheddar-slices",
    categoryId: "dairy-eggs",
    name: "Cheddar Cheese Slices",
    supplier: "Dairy Select Intl",
    unit: "1 kg",
    price: 9.8,
    discountPercent: 0,
    importTime: "08:00 AM, Monday",
    expiryTime: "60 days refrigerated",
    usage: "Burger builds, sandwiches and breakfast menus.",
    description: "Pre-cut cheddar slices designed for fast assembly lines.",
    images: [
      "https://images.pexels.com/photos/4109946/pexels-photo-4109946.jpeg",
      "https://images.pexels.com/photos/5946721/pexels-photo-5946721.jpeg",
      "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg",
    ],
  },
  {
    id: "dairy-unsalted-butter",
    categoryId: "dairy-eggs",
    name: "Unsalted Butter",
    supplier: "Fresh Dairy Hub",
    unit: "1 kg",
    price: 11.4,
    discountPercent: 10,
    importTime: "07:00 AM, Thursday",
    expiryTime: "6 months chilled",
    usage: "Baking, sauteing, finishing sauces and pastry.",
    description: "High-fat unsalted butter for stable baking performance.",
    images: [
      "https://images.pexels.com/photos/531334/pexels-photo-531334.jpeg",
      "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg",
      "https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg",
    ],
  },
  {
    id: "dairy-whipping-cream",
    categoryId: "dairy-eggs",
    name: "Whipping Cream 35%",
    supplier: "Dairy Select Intl",
    unit: "1 L",
    price: 6.7,
    discountPercent: 0,
    importTime: "06:45 AM, Friday",
    expiryTime: "30 days refrigerated",
    usage: "Desserts, soup enrichment, pasta and bakery fillings.",
    description: "Rich dairy cream with strong whipping stability.",
    images: [
      "https://images.pexels.com/photos/4109946/pexels-photo-4109946.jpeg",
      "https://images.pexels.com/photos/5946721/pexels-photo-5946721.jpeg",
      "https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg",
    ],
  },
  {
    id: "dairy-pasteurized-milk",
    categoryId: "dairy-eggs",
    name: "Pasteurized Milk",
    supplier: "Fresh Dairy Hub",
    unit: "1 L",
    price: 2.8,
    discountPercent: 0,
    importTime: "06:10 AM, Daily",
    expiryTime: "10 days refrigerated",
    usage: "Coffee bars, cereal service, sauces and desserts.",
    description: "Whole milk with clean flavor profile for daily beverage prep.",
    images: [
      "https://images.pexels.com/photos/416656/pexels-photo-416656.jpeg",
      "https://images.pexels.com/photos/5946721/pexels-photo-5946721.jpeg",
      "https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg",
    ],
  },
  {
    id: "dairy-quail-eggs",
    categoryId: "dairy-eggs",
    name: "Quail Eggs",
    supplier: "Sunrise Farm Eggs",
    unit: "24 eggs tray",
    price: 5.3,
    discountPercent: 20,
    importTime: "06:40 AM, Tuesday",
    expiryTime: "21 days from packing date",
    usage: "Canapes, ramen topping and premium appetizer plates.",
    description: "Small-sized quail eggs sorted for clean shell and uniformity.",
    images: [
      "https://images.pexels.com/photos/162712/egg-white-food-protein-162712.jpeg",
      "https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg",
      "https://images.pexels.com/photos/6294246/pexels-photo-6294246.jpeg",
    ],
  },
  {
    id: "frozen-green-peas",
    categoryId: "frozen",
    name: "Frozen Green Peas",
    supplier: "Polar Foods Trading",
    unit: "1 kg",
    price: 4.2,
    discountPercent: 15,
    importTime: "08:25 AM, Monday",
    expiryTime: "18 months frozen",
    usage: "Soup, fried rice, pasta and side dishes.",
    description: "IQF peas with bright color and quick reheat performance.",
    images: [
      "https://images.pexels.com/photos/47347/broccoli-vegetable-food-healthy-47347.jpeg",
      "https://images.pexels.com/photos/1656664/pexels-photo-1656664.jpeg",
      "https://images.pexels.com/photos/1351238/pexels-photo-1351238.jpeg",
    ],
  },
  {
    id: "frozen-mixed-vegetables",
    categoryId: "frozen",
    name: "Frozen Mixed Vegetables",
    supplier: "Nordic Cold Chain",
    unit: "1 kg",
    price: 4.8,
    discountPercent: 0,
    importTime: "08:10 AM, Tuesday",
    expiryTime: "24 months frozen",
    usage: "Stir-fry, soups and meal-prep trays.",
    description: "Blend of carrot, corn and peas for convenient bulk cooking.",
    images: [
      "https://images.pexels.com/photos/70862/pexels-photo-70862.jpeg",
      "https://images.pexels.com/photos/1656664/pexels-photo-1656664.jpeg",
      "https://images.pexels.com/photos/257816/pexels-photo-257816.jpeg",
    ],
  },
  {
    id: "frozen-pizza-dough",
    categoryId: "frozen",
    name: "Frozen Pizza Dough Balls",
    supplier: "Arctic Bakery Supply",
    unit: "20 balls pack",
    price: 14.3,
    discountPercent: 25,
    importTime: "09:00 AM, Wednesday",
    expiryTime: "12 months frozen",
    usage: "Pizza stations, flatbread and baked wraps.",
    description: "Pre-portioned dough balls with stable proofing behavior.",
    images: [
      "https://images.pexels.com/photos/2434/bread-food-healthy-breakfast.jpg",
      "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg",
      "https://images.pexels.com/photos/461060/pexels-photo-461060.jpeg",
    ],
  },
  {
    id: "frozen-chicken-nuggets",
    categoryId: "frozen",
    name: "Frozen Chicken Nuggets",
    supplier: "Polar Foods Trading",
    unit: "1 kg",
    price: 7.5,
    discountPercent: 0,
    importTime: "08:50 AM, Friday",
    expiryTime: "15 months frozen",
    usage: "Kids menu, quick service combos and catering trays.",
    description: "Breaded nuggets with crisp coating and consistent size count.",
    images: [
      "https://images.pexels.com/photos/4109233/pexels-photo-4109233.jpeg",
      "https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg",
      "https://images.pexels.com/photos/1893555/pexels-photo-1893555.jpeg",
    ],
  },
  {
    id: "frozen-hash-browns",
    categoryId: "frozen",
    name: "Frozen Hash Browns",
    supplier: "Nordic Cold Chain",
    unit: "1 kg",
    price: 6.1,
    discountPercent: 10,
    importTime: "07:55 AM, Thursday",
    expiryTime: "18 months frozen",
    usage: "Breakfast sets, buffet lines and snack menu.",
    description: "Golden potato patties with fast fryer recovery time.",
    images: [
      "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg",
      "https://images.pexels.com/photos/1893555/pexels-photo-1893555.jpeg",
      "https://images.pexels.com/photos/4109233/pexels-photo-4109233.jpeg",
    ],
  },
  {
    id: "frozen-edamame-beans",
    categoryId: "frozen",
    name: "Frozen Edamame Beans",
    supplier: "Arctic Green Imports",
    unit: "1 kg",
    price: 6.4,
    discountPercent: 0,
    importTime: "09:20 AM, Monday",
    expiryTime: "24 months frozen",
    usage: "Salad bars, poke bowls and healthy snacks.",
    description: "Shelled edamame beans with vibrant color and quick boil time.",
    images: [
      "https://images.pexels.com/photos/1656664/pexels-photo-1656664.jpeg",
      "https://images.pexels.com/photos/70862/pexels-photo-70862.jpeg",
      "https://images.pexels.com/photos/257816/pexels-photo-257816.jpeg",
    ],
  },
  {
    id: "bakery-brioche-buns",
    categoryId: "bakery-grains",
    name: "Brioche Burger Buns",
    supplier: "Urban Bakery Studio",
    unit: "12 buns pack",
    price: 5.2,
    discountPercent: 20,
    importTime: "05:45 AM, Daily",
    expiryTime: "4 days ambient",
    usage: "Burger chains, sandwiches and brunch sets.",
    description: "Soft brioche buns glazed for improved shelf appearance.",
    images: [
      "https://images.pexels.com/photos/461060/pexels-photo-461060.jpeg",
      "https://images.pexels.com/photos/2434/bread-food-healthy-breakfast.jpg",
      "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg",
    ],
  },
  {
    id: "bakery-wholewheat-flour",
    categoryId: "bakery-grains",
    name: "Whole Wheat Flour",
    supplier: "Whole Grain Partners",
    unit: "1 kg",
    price: 2.9,
    discountPercent: 0,
    importTime: "10:05 AM, Tuesday",
    expiryTime: "9 months sealed",
    usage: "Bread baking, pastry and pizza dough blend.",
    description: "Stone-milled flour with high fiber for rustic bakery products.",
    images: [
      "https://images.pexels.com/photos/628776/pexels-photo-628776.jpeg",
      "https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg",
      "https://images.pexels.com/photos/216951/pexels-photo-216951.jpeg",
    ],
  },
  {
    id: "bakery-butter-croissant",
    categoryId: "bakery-grains",
    name: "Butter Croissant",
    supplier: "Urban Bakery Studio",
    unit: "10 pcs",
    price: 8.6,
    discountPercent: 15,
    importTime: "05:10 AM, Daily",
    expiryTime: "2 days ambient",
    usage: "Breakfast buffet, cafe combo and snack service.",
    description: "Layered butter croissants with flaky crust and soft crumb.",
    images: [
      "https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg",
      "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg",
      "https://images.pexels.com/photos/2434/bread-food-healthy-breakfast.jpg",
    ],
  },
  {
    id: "bakery-tortilla-wrap",
    categoryId: "bakery-grains",
    name: "Flour Tortilla Wrap",
    supplier: "Whole Grain Partners",
    unit: "20 pcs",
    price: 6.4,
    discountPercent: 0,
    importTime: "09:35 AM, Friday",
    expiryTime: "45 days sealed",
    usage: "Wrap stations, burritos and meal prep menu.",
    description: "Flexible tortillas with stable size and fold retention.",
    images: [
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
      "https://images.pexels.com/photos/704569/pexels-photo-704569.jpeg",
      "https://images.pexels.com/photos/216951/pexels-photo-216951.jpeg",
    ],
  },
  {
    id: "bakery-multigrain-sandwich",
    categoryId: "bakery-grains",
    name: "Multigrain Sandwich Bread",
    supplier: "Urban Bakery Studio",
    unit: "1 loaf",
    price: 4.6,
    discountPercent: 10,
    importTime: "05:50 AM, Monday",
    expiryTime: "4 days ambient",
    usage: "Sandwich line, toast menu and canape base.",
    description: "Sliced multigrain loaf with soft texture and nutty taste.",
    images: [
      "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg",
      "https://images.pexels.com/photos/2434/bread-food-healthy-breakfast.jpg",
      "https://images.pexels.com/photos/461060/pexels-photo-461060.jpeg",
    ],
  },
  {
    id: "beverages-green-tea-bottle",
    categoryId: "beverages",
    name: "Green Tea Bottle",
    supplier: "Zen Drinks Co.",
    unit: "500 ml",
    price: 2.4,
    discountPercent: 15,
    importTime: "10:30 AM, Daily",
    expiryTime: "8 months sealed",
    usage: "Grab-and-go beverage fridges and combo meals.",
    description: "Unsweetened chilled green tea with clean aftertaste.",
    images: [
      "https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg",
      "https://images.pexels.com/photos/230477/pexels-photo-230477.jpeg",
      "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
    ],
  },
  {
    id: "beverages-oat-milk",
    categoryId: "beverages",
    name: "Barista Oat Milk",
    supplier: "Plant Brew House",
    unit: "1 L",
    price: 3.8,
    discountPercent: 0,
    importTime: "11:10 AM, Monday",
    expiryTime: "6 months sealed",
    usage: "Coffee bars, smoothies and vegan menu.",
    description: "Foam-friendly oat milk for latte and espresso beverages.",
    images: [
      "https://images.pexels.com/photos/5946721/pexels-photo-5946721.jpeg",
      "https://images.pexels.com/photos/416656/pexels-photo-416656.jpeg",
      "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg",
    ],
  },
  {
    id: "beverages-sparkling-water",
    categoryId: "beverages",
    name: "Sparkling Mineral Water",
    supplier: "Aqua Vita",
    unit: "750 ml",
    price: 2.1,
    discountPercent: 0,
    importTime: "10:40 AM, Thursday",
    expiryTime: "12 months sealed",
    usage: "Restaurant table service and mocktail mixes.",
    description: "Fine-bubble sparkling water with clean mineral profile.",
    images: [
      "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg",
      "https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg",
      "https://images.pexels.com/photos/230477/pexels-photo-230477.jpeg",
    ],
  },
  {
    id: "beverages-lemonade-concentrate",
    categoryId: "beverages",
    name: "Lemonade Concentrate",
    supplier: "Citrus Press Co.",
    unit: "1 L",
    price: 4.4,
    discountPercent: 25,
    importTime: "09:55 AM, Tuesday",
    expiryTime: "9 months sealed",
    usage: "Soda mix, cocktails, mocktails and summer sets.",
    description: "Concentrated lemon base with balanced sweet-sour profile.",
    images: [
      "https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg",
      "https://images.pexels.com/photos/616833/pexels-photo-616833.jpeg",
      "https://images.pexels.com/photos/230477/pexels-photo-230477.jpeg",
    ],
  },
  {
    id: "beverages-cocoa-drink-mix",
    categoryId: "beverages",
    name: "Cocoa Drink Mix",
    supplier: "Mountain Roast House",
    unit: "1 kg",
    price: 9.2,
    discountPercent: 10,
    importTime: "11:45 AM, Friday",
    expiryTime: "10 months sealed",
    usage: "Hot chocolate, bakery beverages and dessert pairing.",
    description: "Rich cocoa powder blend for hot and cold drink applications.",
    images: [
      "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
      "https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg",
      "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg",
    ],
  },
];

export function isProductCategorySlug(slug: string): boolean {
  return productCategories.some((c) => c.id === slug);
}

/** Slug có thể là `id` sản phẩm (vd: meat-beef-striploin) hoặc số thứ tự 1-based theo mảng catalog */
export function catalogProductBySlug(slug: string): CatalogProduct | undefined {
  if (/^\d+$/.test(slug)) {
    const index = Number.parseInt(slug, 10) - 1;
    if (index >= 0 && index < catalogProducts.length) {
      return catalogProducts[index];
    }
    return undefined;
  }
  return catalogProducts.find((p) => p.id === slug);
}

export function getCategoryTitle(categoryId: CatalogProduct["categoryId"]): string {
  return productCategories.find((c) => c.id === categoryId)?.title ?? categoryId;
}

export function getProductSku(product: CatalogProduct): string {
  if (product.sku) return product.sku;
  return `PS-${product.id.replace(/-/g, "").slice(0, 12).toUpperCase()}`;
}

export function getProductStock(product: CatalogProduct): number {
  if (product.stockQuantity != null) return product.stockQuantity;
  let hash = 0;
  for (let i = 0; i < product.id.length; i += 1) {
    hash = (hash + product.id.charCodeAt(i) * (i + 1)) % 997;
  }
  return 40 + (hash % 160);
}

function seedFromProductId(productId: string) {
  let hash = 0;
  for (let i = 0; i < productId.length; i += 1) {
    hash = (hash + productId.charCodeAt(i) * (i + 1)) % 100000;
  }
  return hash;
}

export function getProductSoldCount(product: CatalogProduct): number {
  if (product.soldCount != null) return product.soldCount;
  const seed = seedFromProductId(product.id);
  return 8 + (seed % 1200);
}

export function getProductImportedAt(product: CatalogProduct): string {
  if (product.importedAt) return product.importedAt;
  const seed = seedFromProductId(product.id);
  const daysAgo = seed % 180;
  const hours = seed % 24;
  const mins = seed % 60;
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hours, mins, 0, 0);
  return d.toISOString();
}

export function getProductRating(product: CatalogProduct): number {
  if (product.rating != null) return product.rating;
  const seed = seedFromProductId(product.id);
  // 3.6 .. 4.9 (one decimal)
  const r = 3.6 + ((seed % 14) / 10);
  return Number(r.toFixed(1));
}

export function getProductRatingCount(product: CatalogProduct): number {
  if (product.ratingCount != null) return product.ratingCount;
  const seed = seedFromProductId(product.id);
  return 5 + (seed % 900);
}

export function getProductMoq(product: CatalogProduct): string {
  return product.moq ?? "10 units";
}

export function getProductOrigin(product: CatalogProduct): string {
  return product.origin ?? "See batch label / supplier certificate";
}

export function getProductStorage(product: CatalogProduct): string {
  return product.storage ?? "Follow cold chain label on packaging";
}

export function featuredSupplyBySlug(slug: string): FeaturedSupplyItem | undefined {
  const normalized = slug.startsWith("topseller-") ? slug.replace("topseller-", "") : slug;
  return featuredSupplyItems.find((item) => item.id === normalized);
}

export function featuredSupplyToCatalogProduct(item: FeaturedSupplyItem): CatalogProduct {
  const categoryById: Record<string, ProductCategory["id"]> = {
    "seller-1": "fresh-produce",
    "seller-2": "seafood",
    "seller-3": "meat-poultry",
    "seller-4": "bakery-grains",
  };

  return {
    id: `topseller-${item.id}`,
    categoryId: categoryById[item.id] ?? "fresh-produce",
    name: item.name,
    supplier: "Featured Supply Partner",
    unit: "1 kg",
    price: item.price,
    discountPercent: 0,
    importTime: "Daily import schedule",
    expiryTime: "Based on item cold-chain label",
    usage: item.shortDescription,
    description: `${item.shortDescription} This top seller is part of the Featured Supply program and can be added directly to cart or quote flows.`,
    images: [item.imageSrc],
    moq: item.moq,
    origin: item.origin,
    storage: item.storage,
  };
}
