import db from "../config/db.js";

const Cart = {

    getAll(callback) {
        db.query("SELECT * FROM cart", callback);
    },

    getById(id, callback) {
        db.query("SELECT * FROM cart WHERE id = ?", [id], callback);
    }

};

export default Cart;