import { body } from "express-validator";

export const adminRegisterValidator = [
  body("name")
    .notEmpty().withMessage("Name is required"),

  body("email")
    .isEmail().withMessage("Valid email is required"),

  body("phone")
    .matches(/^\+?[\d\s-]+$/).withMessage("Valid phone number is required"),

  body("password")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),

  body("role")
    .optional()
    .isIn(["superadmin", "officer", "verified"]).withMessage("Invalid role"),

  body("department")
    .optional()
    .isIn(["transport", "health", "sanitation", "electricity", "general"]).withMessage("Invalid department")
];

export const adminLoginValidator = [
    body("email")
      .isEmail().withMessage("Valid email is required"),
  
    body("password")
      .notEmpty().withMessage("Password is required")
  ];
  