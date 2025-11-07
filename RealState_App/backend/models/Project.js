import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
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
    developer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Developer",
      required: true,
    },
    developerName: {
      type: String,
      default: "",
    },
    zone: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Zone",
      required: true,
    },
    zoneName: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["Planning", "Under Construction", "Completed", "On Hold"],
      default: "Planning",
    },
    startDate: {
      type: String,
      default: "",
    },
    completionDate: {
      type: String,
      default: "",
    },
    totalUnits: {
      type: Number,
      default: 0,
    },
    availableUnits: {
      type: Number,
      default: 0,
    },
    priceRange: {
      min: {
        type: Number,
        default: 0,
      },
      max: {
        type: Number,
        default: 0,
      },
    },
    amenities: [{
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
projectSchema.index({ developer: 1 });
projectSchema.index({ zone: 1 });
projectSchema.index({ status: 1 });

const Project = mongoose.model("Project", projectSchema);

export default Project;
