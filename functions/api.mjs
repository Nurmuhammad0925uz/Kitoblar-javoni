import express from "express";
import serverless from "serverless-http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// HTML faylni o'qish
const html = fs.readFileSync(
    path.join(__dirname, "../dist/index.html"),
    "utf-8"
);

// HTML sahifani chiqarish
app.get("/", (req, res) => {
    res.type("html").send(html);
});

// Boshqa so'rovlar
app.use((req, res) => {
    res.status(404).send("Sahifa topilmadi");
});

export const handler = serverless(app);