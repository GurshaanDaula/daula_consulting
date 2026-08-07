const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");

app.set(
    "views",
    path.join(__dirname, "views")
);

app.use(
    express.static(
        path.join(__dirname, "public")
    )
);

app.use(
    express.urlencoded({
        extended: true
    })
);

app.use(express.json());

app.get("/", (req, res) => {
    res.render("index", {
        pageTitle:
            "Daula Consulting | Complete Business Solutions",

        currentYear:
            new Date().getFullYear()
    });
});

app.use((req, res) => {
    res
        .status(404)
        .send("Page not found");
});

app.listen(PORT, () => {
    console.log(
        `Daula Consulting is running at http://localhost:${PORT}`
    );
});