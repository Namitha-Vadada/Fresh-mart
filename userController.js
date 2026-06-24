import db from "../config/db.js";

// Register
export const register = (req, res) => {

  const { name, email, phone, password, address } = req.body;

  const sql =
    "INSERT INTO users(name,email,phone,password,address) VALUES(?,?,?,?,?)";

  db.query(
    sql,
    [name, email, phone, password, address],
    (err) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Registration Successful"
      });

    }
  );
};

// Login
export const login = (req, res) => {

  const { email, password } = req.body;

  const sql =
    "SELECT * FROM users WHERE email=? AND password=?";

  db.query(sql, [email, password], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    if (result.length > 0) {
      res.json({
        message: "Login Successful",
        user: result[0]
      });
    } else {
      res.status(401).json({
        message: "Invalid Email or Password"
      });
    }

  });

};