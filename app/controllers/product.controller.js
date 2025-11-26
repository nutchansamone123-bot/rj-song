const Product = require("../models/product.model");

exports.findAll = (req, res) => {
    Product.getAll ((err, data) => {
        if (err)
            res.status(500).send ({
               message:err.message 
        });
        else res.send(data);
    });
};
exports.create = (req, res) => {
    if (!req.body.pro_name || !req.body.price || !req.body.cat_id) {
        res.status(400).send({ message: "Product name, price, and category ID cannot be empty!" });
        return;
    }
const newProduct = new Product({
        pro_name: req.body.pro_name,
        price: req.body.price,
        cat_id: req.body.cat_id
    });
Product.create(newProduct, (error, data) => {
    if (error) {
        res.status(500).send({ message: error.message || "Some error occurred while creating the product."});
    } else {
        res.status(201).send(data);
    }
});
};

exports.update = (req, res) => {
    if (!req.body) {
        res.status(400).send({ message: "data to update be empty!" });
        return;
    }

Product.updateByID(req.params.id, req.body, (error,data) => {
    if (error) {
        if (error.kind === "not_found") {
            res.status(404).send({ message: `Product with id ${req.params.id} not found.`});
        } else {
            res.status(500).send({ message: `Error updating product with id ${req.params.id}` });
        }
    } else {
        res.send(data);
    }
    });
};

exports.delete = (req, res) => {
    Product.remove(req.params.id, (error, data) => {
        if (error) {
            if (error.kind === "not_found") {
                res.status(404).send({ message: `Product with id ${req.params.id} not found.` });
            } else {
                res.status(500).send({ message: `Could not delete product with id ${req.params.id}` });
            }
        } else {
            res.send({ message: "Product was deleted successfully" });
        }
    });
};

