import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  me,
  updateMe,
  getPublicProfile,
  addFavorite,
  removeFavorite,
  listFavorites,
} from "../../controllers/users.controller.js";

const router = Router();

router.get("/me", requireAuth, me);
router.patch("/me", requireAuth, updateMe);
router.get("/:id", getPublicProfile);

router.post("/me/favorites/:propertyId", requireAuth, addFavorite);
router.delete("/me/favorites/:propertyId", requireAuth, removeFavorite);
router.get("/me/favorites", requireAuth, listFavorites);

export default router;
