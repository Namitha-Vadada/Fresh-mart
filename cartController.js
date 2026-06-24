import db from "../config/db.js";

// Get cart items
export const getCart = (req, res) => {

  const sql = "SELECT * FROM cart";

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

};

// Add to cart
export const addToCart = (req, res) => {

  const { product_id, quantity } = req.body;

  const sql =
    "INSERT INTO cart(product_id,quantity) VALUES(?,?)";

  db.query(sql, [product_id, quantity], (err) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Added to Cart"
    });

  });

};

// Remove from cart
export const removeCart = (req, res) => {

  const sql = "DELETE FROM cart WHERE id=?";

  db.query(sql, [req.params.id], (err) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Item Removed"
    });

  });

};