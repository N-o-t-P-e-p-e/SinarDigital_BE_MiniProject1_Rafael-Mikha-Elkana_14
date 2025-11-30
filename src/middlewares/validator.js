export const validateReview = (req, res, next) => {
  const { name, coffee, rating } = req.body;

  if (!name || !coffee || !rating) {
    return res.status(400).send("Fields are required.");
  }

  next();
};
