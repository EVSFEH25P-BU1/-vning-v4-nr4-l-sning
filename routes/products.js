const express = require("express");
const router = express.Router();

const products = [
  {
    id: 1,
    title: "Icecream",
    description: "Very tasty icecream",
    price: 4.5,
  },
  {
    id: 2,
    title: "Chocolate Bar",
    description: "Rich dark chocolate with almonds",
    price: 2.99,
  },
  {
    id: 3,
    title: "Coffee Beans",
    description: "Premium Arabica coffee beans, medium roast",
    price: 12.5,
  },
  {
    id: 4,
    title: "Organic Honey",
    description: "Raw wildflower honey from local farms",
    price: 8.99,
  },
  {
    id: 5,
    title: "Wireless Mouse",
    description: "Ergonomic wireless mouse with USB receiver",
    price: 24.99,
  },
  {
    id: 6,
    title: "Notebook",
    description: "A5 lined notebook, 200 pages",
    price: 6.75,
  },
  {
    id: 7,
    title: "Water Bottle",
    description: "Stainless steel insulated water bottle, 750ml",
    price: 18.5,
  },
  {
    id: 8,
    title: "Phone Case",
    description: "Shockproof silicone phone case with kickstand",
    price: 15.99,
  },
  {
    id: 9,
    title: "Green Tea",
    description: "Japanese sencha green tea, 100g",
    price: 11.25,
  },
  {
    id: 10,
    title: "Desk Lamp",
    description: "LED desk lamp with adjustable brightness",
    price: 32.0,
  },
];

router.get("/", (req, res) => {
  res.json(products);
});

router.get("/:id", (req, res) => {
  const id = Number.parseInt(req.params.id);
  const product = products.find((all) => all.id === id);
  if (product === undefined) {
    res.status(404).send();
    return;
  }

  res.json(product);
});

router.post("/", (req, res) => {
  const title = req.body.title;
  const price = req.body.price;
  const description = req.body.description;

  const product = {
    id: products.length,
    title,
    price,
    description,
  };

  products.push(product);
  res.status(201).json(product);
});

router.delete("/:id", (req, res) => {
  const id = Number.parseInt(req.params.id);

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    if (product.id === id) {
      products.splice(i, 1);
      res.status(204).send();
      return;
    }
  }

  res.status(404).send();
});

router.put("/:id", (req, res) => {
  const id = Number.parseInt(req.params.id);

  const title = req.body.title;
  const price = req.body.price;
  const description = req.body.description;

  const product = products.find((all) => all.id === id);
  if (product === undefined) {
    res.status(404).send();
    return;
  }

  if (title) {
    product.title = title;
  }

  if (price) {
    product.price = price;
  }

  if (description) {
    product.description = description;
  }

  res.json(product);
});

module.exports = router;
