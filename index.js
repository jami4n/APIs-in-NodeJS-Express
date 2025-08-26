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

//create a product
app.post('/api/products', async (req, res) => {
    
    

});


/*
// get list of products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

*/

//get single product
app.get('/api/products/:id', async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);

  } catch (error) {

    console.error(error);
    res.status(500).json({ message: error.message });

  }
});

//update a product
app.put('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});


//delete product
app.delete('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({message:"Product Deleted Successfully"});
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
