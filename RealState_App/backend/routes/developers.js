import express from "express";

const router = express.Router();

// Mock developers database
let developers = [
  {
    id: "1",
    name: "Emaar Properties",
    description: "Leading real estate developer in the UAE",
    email: "contact@emaar.com",
    phone: "+971-4-366-9999",
    website: "https://www.emaar.com",
    logo: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&auto=format&fit=crop",
    established: "1997",
    totalProjects: 150,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "DAMAC Properties",
    description: "Luxury real estate developer",
    email: "info@damacproperties.com",
    phone: "+971-4-390-0000",
    website: "https://www.damacproperties.com",
    logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&auto=format&fit=crop",
    established: "2002",
    totalProjects: 85,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Get all developers
router.get("/", (req, res) => {
  try {
    const { search } = req.query;

    let filteredDevelopers = [...developers];

    // Search by name or description
    if (search) {
      const searchLower = search.toLowerCase();
      filteredDevelopers = filteredDevelopers.filter(
        (d) =>
          d.name.toLowerCase().includes(searchLower) ||
          d.description.toLowerCase().includes(searchLower)
      );
    }

    res.json({
      success: true,
      count: filteredDevelopers.length,
      developers: filteredDevelopers,
    });
  } catch (error) {
    console.error("Get developers error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Get single developer
router.get("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const developer = developers.find((d) => d.id === id);

    if (!developer) {
      return res.status(404).json({ success: false, error: "Developer not found" });
    }

    res.json({
      success: true,
      developer,
    });
  } catch (error) {
    console.error("Get developer error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Create developer (protected)
router.post("/", (req, res) => {
  try {
    const { name, description, email, phone, website, logo, established } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        error: "Name and email are required",
      });
    }

    const newDeveloper = {
      id: Date.now().toString(),
      name,
      description: description || "",
      email,
      phone: phone || "",
      website: website || "",
      logo: logo || "",
      established: established || "",
      totalProjects: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    developers.push(newDeveloper);

    console.log(`✅ Developer created: ${newDeveloper.name}`);

    res.status(201).json({
      success: true,
      message: "Developer created successfully",
      developer: newDeveloper,
    });
  } catch (error) {
    console.error("Create developer error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Update developer (protected)
router.put("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, email, phone, website, logo, established } = req.body;

    const developerIndex = developers.findIndex((d) => d.id === id);

    if (developerIndex === -1) {
      return res.status(404).json({ success: false, error: "Developer not found" });
    }

    developers[developerIndex] = {
      ...developers[developerIndex],
      name: name || developers[developerIndex].name,
      description: description !== undefined ? description : developers[developerIndex].description,
      email: email || developers[developerIndex].email,
      phone: phone !== undefined ? phone : developers[developerIndex].phone,
      website: website !== undefined ? website : developers[developerIndex].website,
      logo: logo !== undefined ? logo : developers[developerIndex].logo,
      established: established !== undefined ? established : developers[developerIndex].established,
      updatedAt: new Date().toISOString(),
    };

    console.log(`✅ Developer updated: ${developers[developerIndex].name}`);

    res.json({
      success: true,
      message: "Developer updated successfully",
      developer: developers[developerIndex],
    });
  } catch (error) {
    console.error("Update developer error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Delete developer (protected)
router.delete("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const developerIndex = developers.findIndex((d) => d.id === id);

    if (developerIndex === -1) {
      return res.status(404).json({ success: false, error: "Developer not found" });
    }

    const deletedDeveloper = developers.splice(developerIndex, 1)[0];

    console.log(`✅ Developer deleted: ${deletedDeveloper.name}`);

    res.json({
      success: true,
      message: "Developer deleted successfully",
      developer: deletedDeveloper,
    });
  } catch (error) {
    console.error("Delete developer error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

export default router;
