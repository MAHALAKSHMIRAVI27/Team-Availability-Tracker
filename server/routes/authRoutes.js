import express from "express";
import {
  registerAdmin,
  loginAdmin,
} from "../controllers/authController.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    message: "Auth Route Working"
  });
});
router.get("/register", (req, res) => {
  res.json({
    message: "Register GET route working. Use POST to register."
  });
});

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);

export default router;