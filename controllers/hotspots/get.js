import db from "../../database.js";

export default async function get(req, res) {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({
            error: "Hotspot ID is required",
        });
    }

    try {
        const pool = db.promise();
        const [results] = await pool.query(
            `SELECT * FROM hotspots WHERE id = ?`,
            [id]
        );

        if (results.length === 0) {
            return res.status(404).json({
                error: "Hotspot not found",
            });
        }

        res.json(results[0]);
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}