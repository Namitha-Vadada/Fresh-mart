import db from "../config/db.js";

// Get all products
export const getProducts = (req, res) => {
  const sql = "SELECT * FROM products";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

// Get one product
export const getProduct = (req, res) => {
  const sql = "SELECT * FROM products WHERE id=?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

// Add product
export const addProduct = (req, res) => {

  const { name, price, category, image, description, stock } = req.body;

  const sql =
    "INSERT INTO products(name,price,category,image,description,stock) VALUES(?,?,?,?,?,?)";

  db.query(
    sql,
    [name, price, category, image, description, stock],
    (err) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({ message: "Product Added Successfully" });
    }
  );
};

// Delete product
export const deleteProduct = (req, res) => {

  const sql = "DELETE FROM products WHERE id=?";

  db.query(sql, [req.params.id], (err) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({ message: "Product Deleted" });

  });
};