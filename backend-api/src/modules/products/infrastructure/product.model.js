const mongoose = require("mongoose");
const { PRODUCT_STOCK_STATUSES } = require("../../../../../shared/contracts/api-contracts");

const sizeSchema = new mongoose.Schema(
  {
    value: {
      type: Number,
      min: 0
    },
    unit: {
      type: String,
      trim: true,
      lowercase: true
    }
  },
  {
    _id: false
  }
);

const ageRangeSchema = new mongoose.Schema(
  {
    minMonths: {
      type: Number,
      min: 0,
      default: null
    },
    maxMonths: {
      type: Number,
      min: 0,
      default: null
    },
    label: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    _id: false
  }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    description: {
      type: String,
      trim: true,
      default: ""
    },
    category: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    subCategory: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },
    brand: {
      type: String,
      trim: true,
      default: ""
    },
    productFamily: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },
    productLine: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },
    productCollection: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },
    tags: {
      type: [String],
      default: []
    },
    keywords: {
      type: [String],
      default: []
    },
    aliases: {
      type: [String],
      default: []
    },
    instagramKeywords: {
      type: [String],
      default: []
    },
    size: {
      type: sizeSchema,
      default: null
    },
    ageRange: {
      type: ageRangeSchema,
      default: null
    },
    material: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },
    flowType: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },
    packSize: {
      type: Number,
      min: 0,
      default: null
    },
    colors: {
      type: [String],
      default: []
    },
    similarGroup: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },
    styleGroup: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },
    alternativeProductIds: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product"
        }
      ],
      default: []
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    currency: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      default: "AZN"
    },
    stockStatus: {
      type: String,
      enum: PRODUCT_STOCK_STATUSES,
      default: "in_stock"
    },
    stockQuantity: {
      type: Number,
      min: 0,
      default: 0
    },
    imageUrls: {
      type: [String],
      default: []
    },
    coverImageUrl: {
      type: String,
      trim: true,
      default: ""
    },
    imageLabels: {
      type: [String],
      default: []
    },
    visualKeywords: {
      type: [String],
      default: []
    },
    websiteUrl: {
      type: String,
      required: true,
      trim: true
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

productSchema.index({ slug: 1 }, { unique: true });
productSchema.index({ category: 1 });
productSchema.index({ productFamily: 1 });
productSchema.index({ productCollection: 1 });
productSchema.index({ tags: 1 });
productSchema.index({ keywords: 1 });
productSchema.index({ aliases: 1 });
productSchema.index({ similarGroup: 1 });
productSchema.index({
  name: "text",
  description: "text",
  tags: "text",
  keywords: "text",
  aliases: "text",
  instagramKeywords: "text",
  visualKeywords: "text"
});
productSchema.index({ stockStatus: 1 });

module.exports = mongoose.model("Product", productSchema);
