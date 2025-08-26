const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3000;
const dbURI = 'mongodb+srv://jamian:Cv0WDHrrKt3UZyPE@projectc.fog8ano.mongodb.net/your_database_name';

const Product = require('./models/product.model.js');
const productRoutes = require('./routes/product.routes.js');

app.use(express.json());
app.use('/api/products', productRoutes);

mongoose.connect(dbURI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () =>
      console.log(`Server running on port ${process.env.PORT || 5000}`)
    );
  })
  .catch((err) => console.error(err));



app.get('/', (req, res) => {
  res.send('Hello Jamian Test!');
});



app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
