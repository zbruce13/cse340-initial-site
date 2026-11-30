
import express from "express";
import { body } from "express-validator";

import {
  buildOrganizations,
  buildOrganizationDetails,
  buildNewOrganization,
  createNewOrganization,
  buildEditOrganization,
  updateExistingOrganization,
} from "../controllers/organizations.js";

import { requireRole } from "../middleware/auth.js";

const router = express.Router();

// Organization validation
const organizationValidation = [
  body("organization_name")
    .trim()
    .notEmpty()
    .withMessage("Organization name is required.")
    .bail()
    .isLength({ min: 3, max: 100 })
    .withMessage("Organization name must be between 3 and 100 characters."),

  body("description")
    .optional({ checkFalsy: true })
    .trim(),

  body("contact_email")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 255 })
    .withMessage("Email cannot exceed 255 characters.")
    .bail()
    .isEmail()
    .withMessage("Please enter a valid email address."),

  body("logo_filename")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 255 })
    .withMessage("Logo filename cannot exceed 255 characters."),
];

// Display all organizations
router.get("/", buildOrganizations);

// Display new organization form
router.get("/new", requireRole("admin"), buildNewOrganization);

// Create organization
router.post(
  "/new",
  requireRole("admin"),
  organizationValidation,
  createNewOrganization
);

// Display edit organization form
router.get("/edit/:id", requireRole("admin"), buildEditOrganization);

// Update organization
router.post(
  "/edit/:id",
  requireRole("admin"),
  organizationValidation,
  updateExistingOrganization
);

// Display organization details
router.get("/:id", buildOrganizationDetails);

export default router;
