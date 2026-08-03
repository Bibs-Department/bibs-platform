const mongoose = require("mongoose");
const {
  CUSTOMER_LANGUAGES,
  CUSTOMER_SOURCES
} = require("../../../../../shared/contracts/api-contracts");

const addressSchema = new mongoose.Schema(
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

const customerSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      trim: true,
      default: ""
    },
    phone: {
      type: String,
      trim: true,
      default: ""
    },
    instagramUserId: {
      type: String,
      trim: true,
      default: null
    },
    instagramUsername: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },
    source: {
      type: String,
      enum: CUSTOMER_SOURCES,
      default: "instagram"
    },
    preferredLanguage: {
      type: String,
      enum: CUSTOMER_LANGUAGES,
      default: "az"
    },
    defaultAddress: {
      type: addressSchema,
      default: () => ({})
    },
    notes: {
      type: String,
      trim: true,
      default: ""
    },
    lastConversationAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

customerSchema.index({ instagramUserId: 1 }, { unique: true, sparse: true });
customerSchema.index({ instagramUsername: 1 });
customerSchema.index({ phone: 1 });

module.exports = mongoose.model("Customer", customerSchema);
