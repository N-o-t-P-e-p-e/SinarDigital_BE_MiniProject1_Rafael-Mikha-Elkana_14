import express from "express";
import apiRoutes from "./apiRoutes.js";
import path from "path";

const router = express.Router();

router.get("/", (req, res) => {
    res.sendFile(path.resolve("public/index.html"));
});

router.get("/form", (req, res) => {
    res.sendFile(path.resolve("public/form.html"));
});

router.get("/reviews", (req, res) => {
    res.sendFile(path.resolve("public/reviews.html"));
});

router.use("/api", apiRoutes);

export default router;
