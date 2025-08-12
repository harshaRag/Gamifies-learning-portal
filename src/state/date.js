export const isNewDay = (lastDate) => {
  if (!lastDate) return true;
  
  const last = new Date(lastDate);
  const today = new Date();
  
  return last.toDateString() !== today.toDateString();
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString();
};

export const getDaysAgo = (date) => {
  const today = new Date();
  const target = new Date(date);
  const diffTime = Math.abs(today - target);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};
