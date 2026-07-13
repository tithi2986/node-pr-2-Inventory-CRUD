const express = require("express");
const path = require("path");

const app = express();

const inventoryRoutes = require("./routes/inventoryRoutes");


app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));


app.set("view engine", "ejs");


app.use("/", inventoryRoutes);


const PORT = 3000;

app.listen(PORT, () => {
    console.log("Server is running...");
    console.log(`http://localhost:${PORT}`);
});