import express from "express";
import db from "../database.js";

import create from "../controllers/hotspots/create.js";
import get from "../controllers/hotspots/get.js";
import edit from "../controllers/hotspots/edit.js";
import deleteHotspot from "../controllers/hotspots/delete.js";

const router = express.Router();

router.options("/", (req, res) => {
    res.set("Allow", "GET,POST,OPTIONS");
    res.sendStatus(204);
});

router.get("/", (req, res) => {
    db.query("SELECT * FROM hotspots", (err, results) => {
        if (err) return res.status(500).json(err);

        res.json(results);
    });
});

router.post("/", create);
router.get("/:id", get);
router.put("/:id", edit);
router.delete("/:id", deleteHotspot);

export default router;