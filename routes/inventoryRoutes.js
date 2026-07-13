const express = require("express");

const router = express.Router();

const inventoryController = require("../controllers/inventoryController");


router.get("/", inventoryController.getProducts);


router.get("/add", inventoryController.showAddPage);
router.post("/add", inventoryController.addProduct);


router.get("/edit/:id", inventoryController.showEditPage);
router.post("/update/:id", inventoryController.updateProduct);


router.get("/delete/:id", inventoryController.deleteProduct);

module.exports = router;