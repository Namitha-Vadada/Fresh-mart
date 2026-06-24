import db from "../config/db.js";

const Order = {

    getAll(callback) {
        db.query("SELECT * FROM orders", callback);
    },

    getById(id, callback) {
        db.query("SELECT * FROM orders WHERE id = ?", [id], callback);
    }

};

export default Order;