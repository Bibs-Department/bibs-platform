const mongoose = require("mongoose");
const {
  BUY_INTENT_STATUSES,
  CONVERSATION_CHANNELS,
  CONVERSATION_STATUSES,
  MESSAGE_SENDERS,
  MESSAGE_TYPES
} = require("../../../../../shared/contracts/api-contracts");

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: String,
      enum: MESSAGE_SENDERS,
      required: true
    },
    type: {
      type: String,
      enum: MESSAGE_TYPES,
      default: "text"
    },
    text: {
      type: String,
      trim: true,
      default: ""
    },
    imageUrl: {
      type: String,
      trim: true,
      default: ""
    },
    matchedProductIds: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product"
        }
      ],
      default: []
    },
    aiConfidence: {
      type: Number,
      min: 0,
      max: 1,
      default: null
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    _id: false
  }
);

const conversationSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true
    },
    channel: {
      type: String,
      enum: CONVERSATION_CHANNELS,
      default: "instagram"
    },
    instagramThreadId: {
      type: String,
      trim: true,
      default: ""
    },
    status: {
      type: String,
      enum: CONVERSATION_STATUSES,
      default: "open"
    },
    needsHandoff: {
      type: Boolean,
      default: false
    },
    lastMessageAt: {
      type: Date,
      default: Date.now
    },
    messages: {
      type: [messageSchema],
      default: []
    },
    lastMatchedProductIds: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product"
        }
      ],
      default: []
    },
    lastAiConfidence: {
      type: Number,
      min: 0,
      max: 1,
      default: null
    },
    lastAiIntent: {
      type: String,
      trim: true,
      default: ""
    },
    buyIntentStatus: {
      type: String,
      enum: BUY_INTENT_STATUSES,
      default: "none"
    },
    buyIntentDetectedAt: {
      type: Date,
      default: null
    },
    fatherNotifiedAt: {
      type: Date,
      default: null
    },
    buyIntentSummary: {
      type: String,
      trim: true,
      default: ""
    },
    checkoutStep: {
      type: String,
      enum: ["none", "collecting_name", "collecting_phone", "collecting_address", "confirming_order", "completed"],
      default: "none"
    },
    checkoutData: {
      fullName: { type: String, default: "" },
      phone: { type: String, default: "" },
      address: { type: String, default: "" }
    }
  },
  {
    timestamps: true
  }
);

conversationSchema.index({ customerId: 1 });
conversationSchema.index({ instagramThreadId: 1 });
conversationSchema.index({ status: 1 });
conversationSchema.index({ needsHandoff: 1 });
conversationSchema.index({ buyIntentStatus: 1 });
conversationSchema.index({ lastMessageAt: -1 });

module.exports = mongoose.model("Conversation", conversationSchema);
