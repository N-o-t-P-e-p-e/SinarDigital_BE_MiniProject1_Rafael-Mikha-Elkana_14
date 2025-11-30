export const calculateAverageRating = (reviews) => {
  const total = reviews.reduce((sum, r) => sum + Number(r.rating), 0);
  return (total / reviews.length).toFixed(1);
};
