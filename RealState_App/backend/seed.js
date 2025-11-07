import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Developer from "./models/Developer.js";
import Project from "./models/Project.js";
import Unit from "./models/Unit.js";
import User from "./models/User.js";
import Zone from "./models/Zone.js";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/realstate";

// Sample data
const seedData = async () => {
  try {
    console.log("🔄 Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    console.log("🗑️  Clearing existing data...");
    await Promise.all([
      Developer.deleteMany({}),
      Zone.deleteMany({}),
      Project.deleteMany({}),
      Unit.deleteMany({}),
      User.deleteMany({}),
    ]);
    console.log("✅ Data cleared");

    // Create Developers
    console.log("👷 Creating developers...");
    const developers = await Developer.create([
      {
        name: "Emaar Properties",
        description: "Leading real estate developer in the UAE",
        email: "contact@emaar.com",
        phone: "+971-4-366-9999",
        website: "https://www.emaar.com",
        logo: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&auto=format&fit=crop",
        established: "1997",
        totalProjects: 150,
      },
      {
        name: "DAMAC Properties",
        description: "Luxury real estate developer",
        email: "info@damacproperties.com",
        phone: "+971-4-390-0000",
        website: "https://www.damacproperties.com",
        logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&auto=format&fit=crop",
        established: "2002",
        totalProjects: 85,
      },
    ]);
    console.log(`✅ Created ${developers.length} developers`);

    // Create Zones
    console.log("🗺️  Creating zones...");
    const zones = await Zone.create([
      {
        name: "Downtown Dubai",
        description: "Heart of Dubai with iconic landmarks",
        city: "Dubai",
        country: "UAE",
        area: "Downtown",
        postalCode: "00000",
        coordinates: {
          latitude: 25.1972,
          longitude: 55.2744,
        },
        features: ["Metro Access", "Shopping Malls", "Restaurants"],
      },
      {
        name: "Dubai Marina",
        description: "Waterfront community with stunning views",
        city: "Dubai",
        country: "UAE",
        area: "Marina",
        postalCode: "00001",
        coordinates: {
          latitude: 25.0805,
          longitude: 55.1397,
        },
        features: ["Beach Access", "Marina Views", "Restaurants", "Metro Access"],
      },
    ]);
    console.log(`✅ Created ${zones.length} zones`);

    // Create Projects
    console.log("🏗️  Creating projects...");
    const projects = await Project.create([
      {
        name: "Burj Khalifa District",
        description: "Luxury residential and commercial project",
        developer: developers[0]._id,
        developerName: developers[0].name,
        zone: zones[0]._id,
        zoneName: zones[0].name,
        status: "Completed",
        startDate: "2004-01-01",
        completionDate: "2010-01-04",
        totalUnits: 900,
        availableUnits: 45,
        priceRange: {
          min: 1500000,
          max: 25000000,
        },
        amenities: ["Swimming Pool", "Gym", "Parking", "Security 24/7", "Garden"],
        images: [
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop",
        ],
      },
      {
        name: "Marina Heights",
        description: "Modern waterfront living",
        developer: developers[1]._id,
        developerName: developers[1].name,
        zone: zones[1]._id,
        zoneName: zones[1].name,
        status: "Under Construction",
        startDate: "2023-06-01",
        completionDate: "2025-12-31",
        totalUnits: 450,
        availableUnits: 320,
        priceRange: {
          min: 900000,
          max: 5000000,
        },
        amenities: ["Beach Access", "Pool", "Gym", "Restaurants", "Spa"],
        images: [
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop",
        ],
      },
    ]);
    console.log(`✅ Created ${projects.length} projects`);

    // Create Units
    console.log("🏠 Creating units...");
    const units = await Unit.create([
      {
        project: projects[0]._id,
        projectName: projects[0].name,
        unitNumber: "A-101",
        type: "Apartment",
        bedrooms: 2,
        bathrooms: 2,
        area: 1200,
        price: 2500000,
        status: "Available",
        floor: 10,
        view: "City View",
        location: {
          latitude: 25.1972,
          longitude: 55.2744,
        },
        features: ["Balcony", "Built-in Wardrobes", "Central AC", "Kitchen Appliances"],
        images: [
          "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop",
        ],
      },
      {
        project: projects[1]._id,
        projectName: projects[1].name,
        unitNumber: "B-205",
        type: "Penthouse",
        bedrooms: 4,
        bathrooms: 3,
        area: 2500,
        price: 4500000,
        status: "Reserved",
        floor: 20,
        view: "Sea View",
        location: {
          latitude: 25.0805,
          longitude: 55.1397,
        },
        features: ["Private Pool", "Terrace", "Maid's Room", "Smart Home System"],
        images: [
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop",
        ],
      },
      {
        project: projects[0]._id,
        projectName: projects[0].name,
        unitNumber: "A-305",
        type: "Apartment",
        bedrooms: 3,
        bathrooms: 2,
        area: 1500,
        price: 3200000,
        status: "Available",
        floor: 30,
        view: "Burj Khalifa View",
        location: {
          latitude: 25.1975,
          longitude: 55.2742,
        },
        features: ["Balcony", "Built-in Wardrobes", "Central AC", "Storage Room"],
        images: [
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop",
        ],
      },
    ]);
    console.log(`✅ Created ${units.length} units`);

    // Create default user
    console.log("👤 Creating default user...");
    const hashedPassword = await bcrypt.hash("12345678", 12);
    await User.create({
      name: "Muhamed",
      email: "muhamed@gmail.com",
      password: hashedPassword,
      provider: "email",
    });
    console.log("✅ Created default user (muhamed@gmail.com / 12345678)");

    console.log("\n🎉 Database seeded successfully!");
    console.log("\n📊 Summary:");
    console.log(`   - ${developers.length} Developers`);
    console.log(`   - ${zones.length} Zones`);
    console.log(`   - ${projects.length} Projects`);
    console.log(`   - ${units.length} Units`);
    console.log(`   - 1 User`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedData();
