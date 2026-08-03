require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });
require("dotenv").config();

const mongoose = require("mongoose");

const connectDatabase = require("../src/config/db");
const Product = require("../src/modules/products/infrastructure/product.model");

const baseStoreUrl = process.env.STORE_WEB_URL || "http://localhost:3000";

const sampleProducts = [
  {
    name: "Bibs Glass Baby Bottle 225 ml Blush",
    slug: "bibs-glass-baby-bottle-225-ml-blush",
    description: "Glass feeding bottle for babies with 225 ml capacity and soft blush tone.",
    category: "bottle",
    subCategory: "baby-bottle",
    brand: "Bibs",
    tags: ["225 ml", "bottle", "glass", "feeding", "blush"],
    keywords: ["bibs bottle", "225 ml bottle", "glass bottle", "feeding bottle"],
    aliases: ["butulka", "bottle", "steklo butylka"],
    instagramKeywords: ["bibs bottle", "225 ml", "blush bottle"],
    size: { value: 225, unit: "ml" },
    ageRange: { minMonths: 0, maxMonths: 24, label: "0-24 months" },
    material: "glass",
    flowType: "medium",
    packSize: 1,
    colors: ["blush"],
    productFamily: "feeding-bottle",
    productLine: "glass-bottle",
    productCollection: "feeding",
    similarGroup: "bibs-bottle-225",
    styleGroup: "feeding-essentials",
    price: 29.9,
    currency: "AZN",
    stockStatus: "in_stock",
    stockQuantity: 14,
    imageUrls: [
      "https://example.com/images/bibs-glass-bottle-225-blush-1.jpg"
    ],
    coverImageUrl: "https://example.com/images/bibs-glass-bottle-225-blush-1.jpg",
    imageLabels: ["glass bottle", "blush feeding bottle", "bibs bottle"],
    visualKeywords: ["bibs glass bottle blush", "225 ml blush bottle"],
    websiteUrl: `${baseStoreUrl}/products/bibs-glass-baby-bottle-225-ml-blush`,
    isActive: true
  },
  {
    name: "Bibs Silicone Pacifier Ivory 0-6 Months",
    slug: "bibs-silicone-pacifier-ivory-0-6-months",
    description: "Round silicone pacifier suitable for newborns and babies up to 6 months.",
    category: "pacifier",
    subCategory: "baby-pacifier",
    brand: "Bibs",
    tags: ["pacifier", "silicone", "ivory", "0-6 months"],
    keywords: ["studio pacifier", "0-6 months pacifier", "ivory pacifier", "bibs pacifier"],
    aliases: ["emzik", "pacifier", "soska"],
    instagramKeywords: ["studio pacifier", "bibs pacifier ivory"],
    size: null,
    ageRange: { minMonths: 0, maxMonths: 6, label: "0-6 months" },
    material: "silicone",
    flowType: "",
    packSize: 1,
    colors: ["ivory"],
    productFamily: "studio",
    productLine: "silicone-pacifier",
    productCollection: "studio",
    similarGroup: "bibs-studio-pacifier-0-6",
    styleGroup: "studio-pacifiers",
    price: 12.5,
    currency: "AZN",
    stockStatus: "in_stock",
    stockQuantity: 30,
    imageUrls: [
      "https://example.com/images/bibs-pacifier-ivory-0-6-1.jpg"
    ],
    coverImageUrl: "https://example.com/images/bibs-pacifier-ivory-0-6-1.jpg",
    imageLabels: ["ivory pacifier", "studio pacifier", "baby pacifier"],
    visualKeywords: ["bibs studio pacifier ivory", "0-6 months ivory pacifier"],
    websiteUrl: `${baseStoreUrl}/products/bibs-silicone-pacifier-ivory-0-6-months`,
    isActive: true
  },
  {
    name: "Pacifier Storage Box Sand",
    slug: "pacifier-storage-box-sand",
    description: "Compact pacifier box for carrying one or two pacifiers cleanly.",
    category: "pacifier-box",
    subCategory: "storage-accessory",
    brand: "Bibs",
    tags: ["pacifier box", "storage", "sand", "travel"],
    keywords: ["pacifier box", "storage box", "travel box"],
    aliases: ["pacifier box", "emzik qutusu", "box"],
    instagramKeywords: ["sand pacifier box", "travel pacifier box"],
    size: null,
    ageRange: null,
    material: "plastic",
    flowType: "",
    packSize: 1,
    colors: ["sand"],
    productFamily: "pacifier-storage",
    productLine: "storage-box",
    productCollection: "accessories",
    similarGroup: "pacifier-box",
    styleGroup: "pacifier-accessories",
    price: 15,
    currency: "AZN",
    stockStatus: "in_stock",
    stockQuantity: 20,
    imageUrls: [
      "https://example.com/images/pacifier-box-sand-1.jpg"
    ],
    coverImageUrl: "https://example.com/images/pacifier-box-sand-1.jpg",
    imageLabels: ["sand pacifier box", "storage accessory", "travel box"],
    visualKeywords: ["bibs pacifier storage box sand", "sand pacifier box"],
    websiteUrl: `${baseStoreUrl}/products/pacifier-storage-box-sand`,
    isActive: true
  },
  {
    name: "Bibs Bottle Nipple Medium Flow 2 Pack",
    slug: "bibs-bottle-nipple-medium-flow-2-pack",
    description: "Medium flow bottle nipple set for Bibs baby bottles.",
    category: "feeding-accessory",
    subCategory: "bottle-accessory",
    brand: "Bibs",
    tags: ["bottle nipple", "medium flow", "feeding", "2 pack"],
    keywords: ["bottle nipple", "medium flow", "2 pack nipple"],
    aliases: ["nipple", "feeding nipple", "soska bottle"],
    instagramKeywords: ["medium flow nipple", "bibs bottle nipple"],
    size: null,
    ageRange: { minMonths: 0, maxMonths: 24, label: "0-24 months" },
    material: "silicone",
    flowType: "medium",
    packSize: 2,
    colors: ["clear"],
    productFamily: "feeding-accessories",
    productLine: "bottle-nipple",
    productCollection: "feeding",
    similarGroup: "bibs-bottle-nipple",
    styleGroup: "feeding-essentials",
    price: 11.9,
    currency: "AZN",
    stockStatus: "in_stock",
    stockQuantity: 18,
    imageUrls: [
      "https://example.com/images/bibs-nipple-medium-flow-2-pack-1.jpg"
    ],
    coverImageUrl: "https://example.com/images/bibs-nipple-medium-flow-2-pack-1.jpg",
    imageLabels: ["bottle nipple", "medium flow nipple", "feeding accessory"],
    visualKeywords: ["bibs medium flow nipple", "2 pack bottle nipple"],
    websiteUrl: `${baseStoreUrl}/products/bibs-bottle-nipple-medium-flow-2-pack`,
    isActive: true
  },
  {
    name: "Baby Feeding Bib Sage",
    slug: "baby-feeding-bib-sage",
    description: "Soft silicone feeding bib with front pocket for easy cleaning.",
    category: "baby-accessory",
    subCategory: "feeding-bib",
    brand: "Bibs",
    tags: ["bib", "feeding", "sage", "silicone"],
    keywords: ["feeding bib", "sage bib", "baby bib"],
    aliases: ["bib", "onsuzluk", "feeding bib"],
    instagramKeywords: ["sage bib", "silicone feeding bib"],
    size: null,
    ageRange: { minMonths: 4, maxMonths: 36, label: "4-36 months" },
    material: "silicone",
    flowType: "",
    packSize: 1,
    colors: ["sage"],
    productFamily: "feeding-accessories",
    productLine: "feeding-bib",
    productCollection: "feeding",
    similarGroup: "feeding-bib",
    styleGroup: "feeding-essentials",
    price: 18.4,
    currency: "AZN",
    stockStatus: "preorder",
    stockQuantity: 0,
    imageUrls: [
      "https://example.com/images/baby-feeding-bib-sage-1.jpg"
    ],
    coverImageUrl: "https://example.com/images/baby-feeding-bib-sage-1.jpg",
    imageLabels: ["sage feeding bib", "silicone bib", "baby bib"],
    visualKeywords: ["sage baby bib", "feeding bib sage"],
    websiteUrl: `${baseStoreUrl}/products/baby-feeding-bib-sage`,
    isActive: true
  }
];

async function seedProducts() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error("MONGODB_URI is required to run the product seed script");
  }

  await connectDatabase();

  for (const product of sampleProducts) {
    await Product.findOneAndUpdate(
      { slug: product.slug },
      product,
      {
        upsert: true,
        returnDocument: "after",
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );
  }

  console.log(`Seeded ${sampleProducts.length} sample products`);
  await mongoose.disconnect();
}

seedProducts().catch(async (error) => {
  console.error("Failed to seed sample products", error);

  try {
    await mongoose.disconnect();
  } catch (disconnectError) {
    console.error("Failed to disconnect MongoDB cleanly", disconnectError);
  }

  process.exit(1);
});
