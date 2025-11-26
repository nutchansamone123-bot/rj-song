const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.json());

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.json({ message: "Welcome to bezkoder application." });
});

app.listen(3000, () =>{
    console.log("Server is runnig on prot 3000.");
});
require("./app/routes/product.route")(app);
require("./app/routes/category.routes")(app);

app.listen(3000, () => {
    console.log("Server is running on prot 3000.");
});