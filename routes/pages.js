const express = require("express");
const router = express.Router();
const path = require("path");

// Home page
router.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

// About page
router.get("/about", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/about.html"));
});

// Contact page
router.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/contact.html"));
});

module.exports = router;
