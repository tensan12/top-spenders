const getDashboard = async () => {
  const response = await fetch('https://dummyjson.com/carts/');

  if (response.status !== 200) {
    throw new Error('Network response was not ok');
  }

  return response.json();
};

export default getDashboard;
