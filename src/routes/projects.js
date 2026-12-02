
import express from "express";
import { body } from "express-validator";

import {
  buildProjects,
  buildProjectDetails,
  addVolunteerToProject,
  removeVolunteerFromProject,
  buildNewProject,
  createNewProject,
  buildEditProject,
  updateExistingProject,
  buildEditProjectCategories,
  updateProjectCategoryAssignments,
} from "../controllers/projects.js";

import {
  requireLogin,
  requireRole,
} from "../middleware/auth.js";

const router = express.Router();

// Project validation
const projectValidation = [
  body("project_name")
    .trim()
    .notEmpty()
    .withMessage("Project name is required.")
    .bail()
    .isLength({ min: 3, max: 100 })
    .withMessage("Project name must be between 3 and 100 characters."),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Project description is required."),

  body("organization_id")
    .trim()
    .notEmpty()
    .withMessage("Please select an organization.")
    .bail()
    .isInt({ min: 1 })
    .withMessage("Please select a valid organization."),

  body("location")
    .trim()
    .isLength({ max: 200 })
    .withMessage("Location cannot exceed 200 characters."),

  body("project_date")
    .optional({ checkFalsy: true })
    .isISO8601({ strict: true })
    .withMessage("Please enter a valid project date."),
];

// Display projects
router.get("/", buildProjects);

// Create projects (admin only)
router.get("/new", requireRole("admin"), buildNewProject);

router.post(
  "/new",
  requireRole("admin"),
  projectValidation,
  createNewProject
);

// Edit project categories (admin only)
router.get(
  "/edit-project-categories/:id",
  requireRole("admin"),
  buildEditProjectCategories
);

router.post(
  "/edit-project-categories/:id",
  requireRole("admin"),
  updateProjectCategoryAssignments
);

// Edit projects (admin only)
router.get("/edit/:id", requireRole("admin"), buildEditProject);

router.post(
  "/edit/:id",
  requireRole("admin"),
  projectValidation,
  updateExistingProject
);

// Volunteer for a project (logged-in users only)
router.post("/:id/volunteer", requireLogin, addVolunteerToProject);

// Remove volunteer signup (logged-in users only)
router.post(
  "/remove-volunteer/:id",
  requireLogin,
  removeVolunteerFromProject
);

// Project details
router.get("/:id", buildProjectDetails);

export default router;
