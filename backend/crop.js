const mongoose = require("mongoose");

const cropSchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    cropName: { type: String, required: true },
    variety: String,
    quantityQt: Number, // quintals
    expectedPricePerQt: Number,
    mandi: String, // nearest mandi name
    location: {
      village: String,
      district: String,
      state: String
    },
    status: {
      type: String,
      enum: ["listed", "booked", "sold"],
      default: "listed"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Crop", cropSchema);
