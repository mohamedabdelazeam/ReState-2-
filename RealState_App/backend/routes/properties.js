import express from "express";

const router = express.Router();

// Mock properties database
let properties = [
  {
    id: "1",
    title: "Modern Apartment in Downtown",
    location: "New York, NY",
    price: 250000,
    rating: 4.8,
    category: "apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    description: "Beautiful modern apartment in the heart of downtown",
    features: ["Parking", "Gym", "Pool"],
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Luxury Villa with Ocean View",
    location: "Miami, FL",
    price: 850000,
    rating: 4.9,
    category: "villa",
    bedrooms: 4,
    bathrooms: 3,
    area: 2500,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811",
    description: "Stunning villa with breathtaking ocean views",
    features: ["Pool", "Garden", "Beach Access"],
    createdAt: new Date().toISOString(),
  },
];

// Get all properties
router.get("/", (req, res) => {
  try {
    const { category, minPrice, maxPrice, search } = req.query;

    let filteredProperties = [...properties];

    // Filter by category
    if (category) {
      filteredProperties = filteredProperties.filter(
        (p) => p.category === category
      );
    }

    // Filter by price range
    if (minPrice) {
      filteredProperties = filteredProperties.filter(
        (p) => p.price >= parseInt(minPrice)
      );
    }

    if (maxPrice) {
      filteredProperties = filteredProperties.filter(
        (p) => p.price <= parseInt(maxPrice)
      );
    }

    // Search by title or location
    if (search) {
      const searchLower = search.toLowerCase();
      filteredProperties = filteredProperties.filter(
        (p) =>
          p.title.toLowerCase().includes(searchLower) ||
          p.location.toLowerCase().includes(searchLower)
      );
    }

    res.json({
      success: true,
      count: filteredProperties.length,
      properties: filteredProperties,
    });
  } catch (error) {
    console.error("Get properties error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get single property
router.get("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const property = properties.find((p) => p.id === id);

    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    res.json({
      success: true,
      property,
    });
  } catch (error) {
    console.error("Get property error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Create property (protected route)
router.post("/", (req, res) => {
  try {
    const {
      title,
      location,
      price,
      category,
      bedrooms,
      bathrooms,
      area,
      description,
      image,
      features,
    } = req.body;

    if (!title || !location || !price) {
      return res
        .status(400)
        .json({ error: "Title, location, and price are required" });
    }

    const newProperty = {
      id: Date.now().toString(),
      title,
      location,
      price: parseInt(price),
      rating: 0,
      category: category || "apartment",
      bedrooms: bedrooms || 1,
      bathrooms: bathrooms || 1,
      area: area || 0,
      image: image || "",
      description: description || "",
      features: features || [],
      createdAt: new Date().toISOString(),
    };

    properties.push(newProperty);

    res.status(201).json({
      success: true,
      property: newProperty,
    });
  } catch (error) {
    console.error("Create property error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;

