
let products = [];


const getProducts = (req, res) => {

    res.render("index", {
        products: products
    });

};


const showAddPage = (req, res) => {

    res.render("add");

};


const addProduct = (req, res) => {


    let newProduct = {
        id: Date.now(),
        name: req.body.name,
        price: req.body.price,
        quantity: req.body.quantity
    };

    products.push(newProduct);

    res.redirect("/");

};


const showEditPage = (req, res) => {

    let id = req.params.id;

    let product;

    for(let i = 0; i < products.length; i++){

        if(products[i].id == id){

            product = products[i];

        }

    }

    res.render("edit", {
        product: product
    });

};


const updateProduct = (req, res) => {

    let id = req.params.id;

    for(let i = 0; i < products.length; i++){

        if(products[i].id == id){

            products[i].name = req.body.name;
            products[i].price = req.body.price;
            products[i].quantity = req.body.quantity;

        }

    }

    res.redirect("/");

};


const deleteProduct = (req, res) => {

    let id = req.params.id;

    for(let i = 0; i < products.length; i++){

        if(products[i].id == id){

            products.splice(i, 1);

        }

    }

    res.redirect("/");

};

module.exports = {
    getProducts,
    showAddPage,
    addProduct,
    showEditPage,
    updateProduct,
    deleteProduct
};