import mongoose from "mongoose";

const developerSchema = new mongoose.Schema(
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
    email: {
      type: String,
      required: true,
      lowercase: true,
    },
    phone: {
      type: String,
      default: "",
    },
    website: {
      type: String,
      default: "",
    },
    logo: {
      type: String,
      default: "",
    },
    established: {
      type: String,
      default: "",
    },
    totalProjects: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Developer = mongoose.model("Developer", developerSchema);

export default Developer;
