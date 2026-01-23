const { response } = require("express");
const sql = require("./db")

const User = function(user) {
    this.email = user.email;
    this.password = user.password;
};

User.create = (newUser, result) => {
    sql.query("INSERT INTO users SET ?", newUser, (err, res) => {
        if (err) {
            console.log("error: ", err);
            result(err, null);
            return;
        }
        result(null, { id: response.insertId, ...newUser });
    });
};
User.loginByEmailAndPassword = (email, password, result) => {
    const qry ="SELECT id, email, password FROM users WHERE email = ? AND password = ?";
    sql.query(qry , [email, password], (error, response) => {
        if( error ) {
            result( error, null );
            return;
        }

        if( response.length ) {
            result( null, response[0] );
            return;
        }

        result( { kind: "not_found" }, null );
    });
};

module.exports = User;