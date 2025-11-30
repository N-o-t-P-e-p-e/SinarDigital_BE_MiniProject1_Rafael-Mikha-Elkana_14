import fs from "fs";
import path from "path";

const dataPath = path.resolve("data/data.json");

export const getReviews = (req, res) => {
    const data = JSON.parse(fs.readFileSync(dataPath));
    res.json({ message: "All reviews", data });
};

export const addReview = (req, res) => {
    const { name, coffee, rating } = req.body;
    const data = JSON.parse(fs.readFileSync(dataPath));
    const newReview = { id: data.length + 1, name, coffee, rating };
    data.push(newReview);
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
    res.redirect("/reviews");
};
