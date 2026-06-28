import dotenv from "dotenv";
import express from "express";
import hotspotsRouter from "./routes/hotspotRouter.js";

dotenv.config()

try {
    const app = express();

    app.use((req, res, next) => {
        res.header("Access-Control-Allow-Origin", "*");
        next();
    });

    app.use((req, res, next) => {
        res.header("Access-Control-Allow-Origin", "*");
        res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
        res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH, OPTIONS");

        if (req.method === "OPTIONS") {
            return res.sendStatus(204);
        }
        next();
    });

    //Middelware to support application/JSON content-type
    app.use(express.json());
    //Middelware to support application/x-www-form-urlencoded content-type
    app.use(express.urlencoded({ extended: true }));

    app.use("/hotspots", hotspotsRouter)

    app.listen(3000, () => console.log('Server running on port 3000'));
} catch (e) {
    console.error("Fatal error:", e.message);
    console.error("Stack trace:", e.stack);
    process.exit(1);
}