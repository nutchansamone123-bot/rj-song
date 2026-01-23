const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors")
const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.json({ message: "Welcome to bezkoder application." });
});

app.listen(3000, () =>{
    console.log("Server is runnig on prot 3000.");
});
require("./app/routes/product.route")(app);
require("./app/routes/user.route")(app);

// app.listen(5000, () => {
//     console.log("Server is running on prot 5000.");
// });