
export const getId = () => {
  return Math.random().toString(36).substring(2, 9); 
};

export const getDate = () => {
  return new Date().toLocaleDateString();
};

export const getCategoryColor = (color) => {
  return color || '#000000';
};
