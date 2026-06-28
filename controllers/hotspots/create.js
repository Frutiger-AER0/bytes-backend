import db from "../../database.js";

export default async function create(req, res) {
    const {name, latitude, longitude, review,} = req.body;

    if (!name || !latitude || !longitude) {
        return res.status(400).json({
            error: "name, and location are required",
        });
    }

    try {
        const pool = db.promise();
        const connection = await pool.getConnection();

        try {
            await connection.beginTransaction();

            const [checkResults] = await connection.query(
                `SELECT id FROM hotspots WHERE name = ? LIMIT 1`,
                [name]
            );
            if (checkResults.length > 0) {
                await connection.release();
                return res.status(409).json({ error: "Hotspot already exists" });
            }

            const [insertResult] = await connection.query(
                `INSERT INTO hotspots(name, latitude, longitude, review, created_at) VALUES (?, ?, ?, ?, NOW())`,
                [name, latitude, longitude, review]
            );

            const hotspotId = insertResult.insertId;

            await connection.commit();
            connection.release();

            return res.status(201).json({
                message: "Hotspot created",
                id: hotspotId,
            });
        } catch (innerError) {
            try {
                await connection.rollback();
            } catch (rollbackError) {
                console.error("Rollback error:", rollbackError);
            }
            connection.release();
            return res.status(500).json({ error: innerError.message });
        }
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}