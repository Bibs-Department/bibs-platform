const mongoose = require("mongoose");
const {
  DELIVERY_METHODS,
  ORDER_SOURCES,
  ORDER_STATUSES
} = require("../../../../../shared/contracts/api-contracts");

const orderItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      default: null
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    unitPrice: {
      type: Number,
      required: true,
      min: 0
    },
    lineTotal: {
      type: Number,
      required: true,
      min: 0
    }
  },
  {
    _id: false
  }
);

const deliveryAddressSchema = new mongoose.Schema(
  {
    city: {
      type: String,
      trim: true,
      default: ""
    },
    district: {
      type: String,
      trim: true,
      default: ""
    },
    fullText: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    _id: false
  }
);

const orderSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true
    },
    source: {
      type: String,
      enum: ORDER_SOURCES,
      default: "instagram"
    },
    items: {
      type: [orderItemSchema],
      validate: {
        validator(items) {
          return Array.isArray(items) && items.length > 0;
        },
        message: "Order must contain at least one item"
      }
    },
    subtotal: {
      type: Number,
      required: true,
      min: 0
    },
    deliveryPrice: {
      type: Number,
      min: 0,
      default: null
    },
    currency: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      default: "AZN"
    },
    deliveryMethod: {
      type: String,
      enum: DELIVERY_METHODS,
      default: "yango_manual"
    },
    deliveryAddress: {
      type: deliveryAddressSchema,
      default: () => ({})
    },
    customerNote: {
      type: String,
      trim: true,
      default: ""
    },
    adminNote: {
      type: String,
      trim: true,
      default: ""
    },
    status: {
      type: String,
      enum: ORDER_STATUSES,
      default: "new"
    },
    paymentStatus: {
      type: String,
      enum: ["cash_on_delivery", "pending", "paid", "cancelled"],
      default: "cash_on_delivery"
    },
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      default: null
    }
  },
  {
    timestamps: true
  }
);

orderSchema.index({ customerId: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ source: 1 });
orderSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Order", orderSchema);
