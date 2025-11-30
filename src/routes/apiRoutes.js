import express from "express";
import { getReviews, addReview } from "../controllers/apiController.js";
import { validateReview } from "../middlewares/validator.js";

const router = express.Router();

router.get("/reviews", getReviews);
router.post("/reviews", validateReview, addReview);

export default router;
