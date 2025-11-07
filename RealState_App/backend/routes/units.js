import express from "express";
import mongoose from "mongoose";
import Unit from "../models/Unit.js";

const router = express.Router();

// Check if MongoDB is connected
const isMongoConnected = () => mongoose.connection.readyState === 1;

// Mock units database
let units = [
  {
    id: "1",
    projectId: "1",
    projectName: "Burj Khalifa District",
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
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    projectId: "2",
    projectName: "Marina Heights",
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
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Get all units
router.get("/", async (req, res) => {
  try {
    const { projectId, type, status, minPrice, maxPrice, bedrooms, search } = req.query;

    if (isMongoConnected()) {
      // Use MongoDB
      const filter = {};
      
      if (projectId) filter.project = projectId;
      if (type) filter.type = type;
      if (status) filter.status = status;
      if (bedrooms) filter.bedrooms = parseInt(bedrooms);
      if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice) filter.price.$gte = parseInt(minPrice);
        if (maxPrice) filter.price.$lte = parseInt(maxPrice);
      }
      if (search) {
        filter.$or = [
          { unitNumber: { $regex: search, $options: "i" } },
          { projectName: { $regex: search, $options: "i" } },
        ];
      }

      const mongoUnits = await Unit.find(filter).lean();
      
      // Transform MongoDB docs to match frontend format
      const transformedUnits = mongoUnits.map(u => ({
        id: u._id.toString(),
        projectId: u.project.toString(),
        projectName: u.projectName,
        unitNumber: u.unitNumber,
        type: u.type,
        bedrooms: u.bedrooms,
        bathrooms: u.bathrooms,
        area: u.area,
        price: u.price,
        status: u.status,
        floor: u.floor,
        view: u.view,
        location: u.location,
        features: u.features,
        images: u.images,
        createdAt: u.createdAt,
        updatedAt: u.updatedAt,
      }));

      return res.json({
        success: true,
        count: transformedUnits.length,
        units: transformedUnits,
      });
    }

    // Fallback to in-memory storage
    let filteredUnits = [...units];

    // Filter by project
    if (projectId) {
      filteredUnits = filteredUnits.filter((u) => u.projectId === projectId);
    }

    // Filter by type
    if (type) {
      filteredUnits = filteredUnits.filter((u) => u.type === type);
    }

    // Filter by status
    if (status) {
      filteredUnits = filteredUnits.filter((u) => u.status === status);
    }

    // Filter by price range
    if (minPrice) {
      filteredUnits = filteredUnits.filter((u) => u.price >= parseInt(minPrice));
    }
    if (maxPrice) {
      filteredUnits = filteredUnits.filter((u) => u.price <= parseInt(maxPrice));
    }

    // Filter by bedrooms
    if (bedrooms) {
      filteredUnits = filteredUnits.filter((u) => u.bedrooms === parseInt(bedrooms));
    }

    // Search by unit number or project name
    if (search) {
      const searchLower = search.toLowerCase();
      filteredUnits = filteredUnits.filter(
        (u) =>
          u.unitNumber.toLowerCase().includes(searchLower) ||
          u.projectName.toLowerCase().includes(searchLower)
      );
    }

    res.json({
      success: true,
      count: filteredUnits.length,
      units: filteredUnits,
    });
  } catch (error) {
    console.error("Get units error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Get single unit
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (isMongoConnected()) {
      // Use MongoDB
      const unit = await Unit.findById(id).lean();
      
      if (!unit) {
        return res.status(404).json({ success: false, error: "Unit not found" });
      }

      // Transform to match frontend format
      const transformedUnit = {
        id: unit._id.toString(),
        projectId: unit.project.toString(),
        projectName: unit.projectName,
        unitNumber: unit.unitNumber,
        type: unit.type,
        bedrooms: unit.bedrooms,
        bathrooms: unit.bathrooms,
        area: unit.area,
        price: unit.price,
        status: unit.status,
        floor: unit.floor,
        view: unit.view,
        location: unit.location,
        features: unit.features,
        images: unit.images,
        createdAt: unit.createdAt,
        updatedAt: unit.updatedAt,
      };

      return res.json({
        success: true,
        unit: transformedUnit,
      });
    }

    // Fallback to in-memory
    const unit = units.find((u) => u.id === id);

    if (!unit) {
      return res.status(404).json({ success: false, error: "Unit not found" });
    }

    res.json({
      success: true,
      unit,
    });
  } catch (error) {
    console.error("Get unit error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Create unit (protected)
router.post("/", (req, res) => {
  try {
    const {
      projectId,
      projectName,
      unitNumber,
      type,
      bedrooms,
      bathrooms,
      area,
      price,
      status,
      floor,
      view,
      location,
      features,
      images,
    } = req.body;

    if (!projectId || !unitNumber || !type) {
      return res.status(400).json({
        success: false,
        error: "Project, unit number, and type are required",
      });
    }

    // Validate location coordinates
    if (location) {
      if (
        typeof location.latitude !== "number" ||
        typeof location.longitude !== "number"
      ) {
        return res.status(400).json({
          success: false,
          error: "Location must include valid latitude and longitude numbers",
        });
      }

      if (
        location.latitude < -90 ||
        location.latitude > 90 ||
        location.longitude < -180 ||
        location.longitude > 180
      ) {
        return res.status(400).json({
          success: false,
          error: "Invalid latitude or longitude values",
        });
      }
    }

    const newUnit = {
      id: Date.now().toString(),
      projectId,
      projectName: projectName || "",
      unitNumber,
      type,
      bedrooms: bedrooms || 0,
      bathrooms: bathrooms || 0,
      area: area || 0,
      price: price || 0,
      status: status || "Available",
      floor: floor || 0,
      view: view || "",
      location: location || { latitude: 0, longitude: 0 },
      features: features || [],
      images: images || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    units.push(newUnit);

    console.log(`✅ Unit created: ${newUnit.unitNumber} in ${newUnit.projectName}`);

    res.status(201).json({
      success: true,
      message: "Unit created successfully",
      unit: newUnit,
    });
  } catch (error) {
    console.error("Create unit error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Update unit (protected)
router.put("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const unitIndex = units.findIndex((u) => u.id === id);

    if (unitIndex === -1) {
      return res.status(404).json({ success: false, error: "Unit not found" });
    }

    // Validate location if provided
    if (updateData.location) {
      if (
        typeof updateData.location.latitude !== "number" ||
        typeof updateData.location.longitude !== "number"
      ) {
        return res.status(400).json({
          success: false,
          error: "Location must include valid latitude and longitude numbers",
        });
      }
    }

    units[unitIndex] = {
      ...units[unitIndex],
      ...updateData,
      id: units[unitIndex].id,
      createdAt: units[unitIndex].createdAt,
      updatedAt: new Date().toISOString(),
    };

    console.log(`✅ Unit updated: ${units[unitIndex].unitNumber}`);

    res.json({
      success: true,
      message: "Unit updated successfully",
      unit: units[unitIndex],
    });
  } catch (error) {
    console.error("Update unit error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Delete unit (protected)
router.delete("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const unitIndex = units.findIndex((u) => u.id === id);

    if (unitIndex === -1) {
      return res.status(404).json({ success: false, error: "Unit not found" });
    }

    const deletedUnit = units.splice(unitIndex, 1)[0];

    console.log(`✅ Unit deleted: ${deletedUnit.unitNumber}`);

    res.json({
      success: true,
      message: "Unit deleted successfully",
      unit: deletedUnit,
    });
  } catch (error) {
    console.error("Delete unit error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

export default router;
