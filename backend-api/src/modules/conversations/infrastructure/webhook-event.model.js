const mongoose = require("mongoose");

const webhookEventSchema = new mongoose.Schema(
  {
    provider: {
      type: String,
      required: true,
      trim: true
    },
    eventId: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["processing", "processed", "failed"],
      default: "processing"
    },
    attempts: {
      type: Number,
      default: 1,
      min: 1
    },
    lastError: {
      type: String,
      trim: true,
      default: ""
    },
    processedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

webhookEventSchema.index({ provider: 1, eventId: 1 }, { unique: true });
webhookEventSchema.index({ status: 1, updatedAt: 1 });

module.exports = mongoose.model("WebhookEvent", webhookEventSchema);
