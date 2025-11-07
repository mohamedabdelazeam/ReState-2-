import mongoose from "mongoose";

const zoneSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    city: {
      type: String,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
    area: {
      type: String,
      default: "",
    },
    postalCode: {
      type: String,
      default: "",
    },
    coordinates: {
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
  },
  {
    timestamps: true,
  }
);

// Create index for geospatial queries
zoneSchema.index({ "coordinates.latitude": 1, "coordinates.longitude": 1 });

const Zone = mongoose.model("Zone", zoneSchema);

export default Zone;
