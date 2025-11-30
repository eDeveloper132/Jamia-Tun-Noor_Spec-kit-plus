const app = require('./src/app');

const PORT = process.env.PORT || 5000; // You can change this or use environment variables

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
