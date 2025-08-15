import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { engine } from "express-handlebars";

import { MONGO_URL } from "./constants/index.js";
import { conn } from "./config/connect_db.js";
import mainRouter from "./routes/index.js";

// Loads environment variables from .env file
dotenv.config();

const app = express();

// Database connection
await conn(MONGO_URL);

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Express handlebars configuration
app.engine(
    "handlebars",
    engine({
        layoutsDir: "./src/views/layouts",
        defaultLayout: "main",
        partialsDir: "./src/views/partials",
    })
);
app.set("view engine", "handlebars");
app.set("views", "./src/views/pages");

// Routes
app.use("/", mainRouter);
import { notFoundPage } from "./controllers/notFoundPage.controller.js";
app.get('/:slug', notFoundPage)


// Initialize server
app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
