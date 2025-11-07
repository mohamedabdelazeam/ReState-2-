import express from "express";

const router = express.Router();

// Mock projects database
let projects = [
  {
    id: "1",
    name: "Burj Khalifa District",
    description: "Luxury residential and commercial project",
    developerId: "1",
    developerName: "Emaar Properties",
    zoneId: "1",
    zoneName: "Downtown Dubai",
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
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop",
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Marina Heights",
    description: "Modern waterfront living",
    developerId: "2",
    developerName: "DAMAC Properties",
    zoneId: "2",
    zoneName: "Dubai Marina",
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
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Get all projects
router.get("/", (req, res) => {
  try {
    const { developerId, zoneId, status, search } = req.query;

    let filteredProjects = [...projects];

    // Filter by developer
    if (developerId) {
      filteredProjects = filteredProjects.filter((p) => p.developerId === developerId);
    }

    // Filter by zone
    if (zoneId) {
      filteredProjects = filteredProjects.filter((p) => p.zoneId === zoneId);
    }

    // Filter by status
    if (status) {
      filteredProjects = filteredProjects.filter((p) => p.status === status);
    }

    // Search by name or description
    if (search) {
      const searchLower = search.toLowerCase();
      filteredProjects = filteredProjects.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    res.json({
      success: true,
      count: filteredProjects.length,
      projects: filteredProjects,
    });
  } catch (error) {
    console.error("Get projects error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Get single project
router.get("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const project = projects.find((p) => p.id === id);

    if (!project) {
      return res.status(404).json({ success: false, error: "Project not found" });
    }

    res.json({
      success: true,
      project,
    });
  } catch (error) {
    console.error("Get project error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Create project (protected)
router.post("/", (req, res) => {
  try {
    const {
      name,
      description,
      developerId,
      developerName,
      zoneId,
      zoneName,
      status,
      startDate,
      completionDate,
      totalUnits,
      availableUnits,
      priceRange,
      amenities,
      images,
    } = req.body;

    if (!name || !developerId || !zoneId) {
      return res.status(400).json({
        success: false,
        error: "Name, developer, and zone are required",
      });
    }

    const newProject = {
      id: Date.now().toString(),
      name,
      description: description || "",
      developerId,
      developerName: developerName || "",
      zoneId,
      zoneName: zoneName || "",
      status: status || "Planning",
      startDate: startDate || "",
      completionDate: completionDate || "",
      totalUnits: totalUnits || 0,
      availableUnits: availableUnits || 0,
      priceRange: priceRange || { min: 0, max: 0 },
      amenities: amenities || [],
      images: images || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    projects.push(newProject);

    console.log(`✅ Project created: ${newProject.name}`);

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project: newProject,
    });
  } catch (error) {
    console.error("Create project error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Update project (protected)
router.put("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const projectIndex = projects.findIndex((p) => p.id === id);

    if (projectIndex === -1) {
      return res.status(404).json({ success: false, error: "Project not found" });
    }

    projects[projectIndex] = {
      ...projects[projectIndex],
      ...updateData,
      id: projects[projectIndex].id,
      createdAt: projects[projectIndex].createdAt,
      updatedAt: new Date().toISOString(),
    };

    console.log(`✅ Project updated: ${projects[projectIndex].name}`);

    res.json({
      success: true,
      message: "Project updated successfully",
      project: projects[projectIndex],
    });
  } catch (error) {
    console.error("Update project error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

// Delete project (protected)
router.delete("/:id", (req, res) => {
  try {
    const { id } = req.params;
    const projectIndex = projects.findIndex((p) => p.id === id);

    if (projectIndex === -1) {
      return res.status(404).json({ success: false, error: "Project not found" });
    }

    const deletedProject = projects.splice(projectIndex, 1)[0];

    console.log(`✅ Project deleted: ${deletedProject.name}`);

    res.json({
      success: true,
      message: "Project deleted successfully",
      project: deletedProject,
    });
  } catch (error) {
    console.error("Delete project error:", error);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

export default router;
