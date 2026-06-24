import db from "../config/db.js";

// Place Order
export const placeOrder = (req, res) => {

  const { user_id, total } = req.body;

  const sql =
    "INSERT INTO orders(user_id,total) VALUES(?,?)";

  db.query(sql, [user_id, total], (err) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Order Placed Successfully"
    });

  });

};

// Get Orders
export const getOrders = (req, res) => {

  const sql = "SELECT * FROM orders";

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

};