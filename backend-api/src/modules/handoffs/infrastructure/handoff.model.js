const mongoose = require("mongoose");
const {
  HANDOFF_PRIORITIES,
  HANDOFF_REASONS,
  HANDOFF_STATUSES
} = require("../../../../../shared/contracts/api-contracts");

const handoffSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true
    },
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      required: true
    },
    reason: {
      type: String,
      enum: HANDOFF_REASONS,
      required: true
    },
    status: {
      type: String,
      enum: HANDOFF_STATUSES,
      default: "open"
    },
    priority: {
      type: String,
      enum: HANDOFF_PRIORITIES,
      default: "medium"
    },
    summary: {
      type: String,
      trim: true,
      default: ""
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null
    },
    resolvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null
    },
    resolvedNote: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

handoffSchema.index({ conversationId: 1 });
handoffSchema.index({ customerId: 1 });
handoffSchema.index({ status: 1 });
handoffSchema.index({ priority: 1 });

module.exports = mongoose.model("Handoff", handoffSchema);
