const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Task 2: Serve static files
app.use(express.static("public"));

// Task 6: Use Express Router
const pagesRouter = require("./routes/pages");
app.use("/", pagesRouter);

// Task 4: JSON API endpoint
app.get("/api/time", (req, res) => {
    res.json({
        datetime: new Date().toISOString(),
        timestamp: Date.now()
    });
});

// Task 5: 404 handler
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, "public/404.html"));
});

// Task 5: 500 handler
app.use((err, req, res, next) => {
    console.error("Server Error:", err.stack);
    res.status(500).sendFile(path.join(__dirname, "public/500.html"));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
//moi