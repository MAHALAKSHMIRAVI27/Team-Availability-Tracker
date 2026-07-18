import express from "express";
import {
  getUsers,
  createUser,
  updateAvailability,
  deleteUser
} from "../controllers/userController.js";

const router = express.Router();


// Get all users
router.get("/", getUsers);


// Create new user
router.post("/", createUser);


// Update availability status
router.put("/:id", updateAvailability);


export default router;