import db from "../config/db.js";

const User = {

    getAll(callback) {
        db.query("SELECT * FROM users", callback);
    },

    getById(id, callback) {
        db.query("SELECT * FROM users WHERE id = ?", [id], callback);
    }

};

export default User;