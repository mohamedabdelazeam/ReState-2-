import mongoose from "mongoose";

const unitSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    projectName: {
      type: String,
      default: "",
    },
    unitNumber: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      enum: ["Apartment", "Penthouse", "Villa", "Townhouse", "Studio", "Office", "Shop"],
    },
    bedrooms: {
      type: Number,
      default: 0,
    },
    bathrooms: {
      type: Number,
      default: 0,
    },
    area: {
      type: Number,
      default: 0,
      // Area in square feet
    },
    price: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ["Available", "Reserved", "Sold", "Under Offer"],
      default: "Available",
    },
    floor: {
      type: Number,
      default: 0,
    },
    view: {
      type: String,
      default: "",
    },
    location: {
      latitude: {
        type: Number,
        required: true,
      },
      longitude: {
        type: Number,
        required: true,
      },
    },
    features: [{
      type: String,
    }],
    images: [{
      type: String,
    }],
  },
  {
    timestamps: true,
  }
);

// Indexes for better query performance
unitSchema.index({ project: 1 });
unitSchema.index({ type: 1 });
unitSchema.index({ status: 1 });
unitSchema.index({ price: 1 });
unitSchema.index({ bedrooms: 1 });
unitSchema.index({ "location.latitude": 1, "location.longitude": 1 });

const Unit = mongoose.model("Unit", unitSchema);

export default Unit;
