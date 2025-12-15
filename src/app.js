const express = require('express');
const productMiddleware = require('./middlewares/logger.middleware');
const productRouter = require('./routes/product.routes');
const {ApiError, NotFoundError, ValidationError} = require('./errors/ApiError');

const app = express();

// Middlewares
app.use(productMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Routes
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Products</title>
      </head>
      <body>
        <h1>Products</h1>
        <a href="/api/products">Liste des produits</a>

        <form id="productForm" action="/api/products" method="post">
            <label for="id">ID :</label>
            <input type="number" id="id" name="id"><br><br>

            <label for="name">Nom :</label>
            <input type="text" id="name" name="name"><br><br>

            <label for="price">Prix :</label>
            <input type="number" step="0.01" id="price" name="price"><br><br>

            <label for="stock">Stock :</label>
            <input type="number" id="stock" name="stock"><br><br>

            <label for="active">Actif :</label>
            <input type="checkbox" id="active" name="active"><br><br>

            <button type="submit">Ajouter</button>
        </form>
      </body>
    </html>
  `);
});


app.use('/api/products', productRouter);

//404
app.use((req, res, next) => {
    next(new NotFoundError("Route introuvable"));
});

app.use(errorHandler);

module.exports = app;