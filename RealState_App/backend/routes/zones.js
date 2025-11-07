import express from "express";

const router = express.Router();

// Mock zones database
let zones = [
  {
    id: "1",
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
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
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
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Get all zones
router.get("/", (req, res) => {
  try {
    const { city, search } = req.query;

    let filteredZones = [...zones];

    // Filter by city
    if (city) {
      filteredZones = filteredZones.filter(
        (z) => z.city.toLowerCase() === city.toLowerCase()
      );
    }

    // Search by name or description
    if (search) {
      const searchLower = search.toLowerCase();
      filteredZones = filteredZones.filter(
        (z) =>
          z.name.toLowerCase().includes(searchLower) ||
          z.description.toLowerCase().includes(searchLower)
      );
    }

    res.json({
      success: true,
      count: filteredZones.length,
      zones: filteredZones,
    });
  } catch (error) {
    console.error("Get zones error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Get single zone
router.get("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const zone = zones.find((z) => z.id === id);

    if (!zone) {
      return res.status(404).json({ success: false, error: "Zone not found" });
    }

    res.json({
      success: true,
      zone,
    });
  } catch (error) {
    console.error("Get zone error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Create zone (protected)
router.post("/", (req, res) => {
  try {
    const { name, description, city, country, area, postalCode, coordinates, features } = req.body;

    if (!name || !city || !country) {
      return res.status(400).json({
        success: false,
        error: "Name, city, and country are required",
      });
    }

    const newZone = {
      id: Date.now().toString(),
      name,
      description: description || "",
      city,
      country,
      area: area || "",
      postalCode: postalCode || "",
      coordinates: coordinates || { latitude: 0, longitude: 0 },
      features: features || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    zones.push(newZone);

    console.log(`✅ Zone created: ${newZone.name}`);

    res.status(201).json({
      success: true,
      message: "Zone created successfully",
      zone: newZone,
    });
  } catch (error) {
    console.error("Create zone error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Update zone (protected)
router.put("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, city, country, area, postalCode, coordinates, features } = req.body;

    const zoneIndex = zones.findIndex((z) => z.id === id);

    if (zoneIndex === -1) {
      return res.status(404).json({ success: false, error: "Zone not found" });
    }

    zones[zoneIndex] = {
      ...zones[zoneIndex],
      name: name || zones[zoneIndex].name,
      description: description !== undefined ? description : zones[zoneIndex].description,
      city: city || zones[zoneIndex].city,
      country: country || zones[zoneIndex].country,
      area: area !== undefined ? area : zones[zoneIndex].area,
      postalCode: postalCode !== undefined ? postalCode : zones[zoneIndex].postalCode,
      coordinates: coordinates || zones[zoneIndex].coordinates,
      features: features || zones[zoneIndex].features,
      updatedAt: new Date().toISOString(),
    };

    console.log(`✅ Zone updated: ${zones[zoneIndex].name}`);

    res.json({
      success: true,
      message: "Zone updated successfully",
      zone: zones[zoneIndex],
    });
  } catch (error) {
    console.error("Update zone error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Delete zone (protected)
router.delete("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const zoneIndex = zones.findIndex((z) => z.id === id);

    if (zoneIndex === -1) {
      return res.status(404).json({ success: false, error: "Zone not found" });
    }

    const deletedZone = zones.splice(zoneIndex, 1)[0];

    console.log(`✅ Zone deleted: ${deletedZone.name}`);

    res.json({
      success: true,
      message: "Zone deleted successfully",
      zone: deletedZone,
    });
  } catch (error) {
    console.error("Delete zone error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

export default router;
