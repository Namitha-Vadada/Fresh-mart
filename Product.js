import db from "../config/db.js";

const Product = {

    getAll(callback) {
        db.query("SELECT * FROM products", callback);
    },

    getById(id, callback) {
        db.query("SELECT * FROM products WHERE id = ?", [id], callback);
    }

};

export default Product;