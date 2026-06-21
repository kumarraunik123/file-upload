const express = require("express");
const multer = require("multer");
const pdfParse = require("pdf-parse");
const fs = require("fs");

const app = express();

// Multer configuration
const upload = multer({
    dest: "uploads/"
});

// Home Route
app.get("/", (req, res) => {
    res.send("Hey I am Raunik Kumar");
});

// Upload Form
app.get("/upload", (req, res) => {
    res.send(`
        <h2>Upload PDF</h2>
        <form action="/upload" method="POST" enctype="multipart/form-data">
            <input type="file" name="pdf" accept=".pdf" required />
            <button type="submit">Upload PDF</button>
        </form>
    `);
});

// Upload and Read PDF
app.post("/upload", upload.single("pdf"), async (req, res) => {
    try {
        // Check if file exists
        if (!req.file) {
            return res.status(400).send("No PDF file uploaded");
        }

        console.log("Uploaded File:", req.file);

        // Read uploaded PDF
        const dataBuffer = fs.readFileSync(req.file.path);

        // Extract text from PDF
        const pdfData = await pdfParse(dataBuffer);

        // Delete uploaded file (optional)
        fs.unlinkSync(req.file.path);

        // Send extracted text
        res.send(`
            <h2>PDF Text Extracted Successfully</h2>
            <pre>${pdfData.text}</pre>
        `);

    } catch (error) {
        console.error("Error:", error);
        res.status(500).send("Error processing PDF");
    }
});

// Start Server
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});  