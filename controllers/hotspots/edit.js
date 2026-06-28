import db from "../../database.js";

export default async function edit(req, res) {
    const { id } = req.params;
    const { name, latitude, longitude, review } = req.body;

    if (!id) {
        return res.status(400).json({
            error: "Hotspot ID is required",
        });
    }

    // At least one field must be provided
    if (!name && !latitude && !longitude && !review) {
        return res.status(400).json({
            error: "At least one field (name, latitude, longitude, review) is required",
        });
    }

    try {
        const pool = db.promise();
        const connection = await pool.getConnection();

        try {
            // Check if hotspot name already exists (excluding current user)
            if (name) {
                const [checkResults] = await connection.query(
                    `SELECT id FROM hotspots WHERE name = ? AND id != ? LIMIT 1`,
                    [name || null, id]
                );
                if (checkResults.length > 0) {
                    connection.release();
                    return res.status(409).json({ error: "hotspot name already exists" });
                }
            }

            // Build dynamic update query
            const updateFields = [];
            const updateValues = [];

            if (name) {
                updateFields.push("name = ?");
                updateValues.push(name);
            }
            if (latitude) {
                updateFields.push("latitude = ?");
                updateValues.push(latitude);
            }
            if (longitude) {
                updateFields.push("longitude = ?");
                updateValues.push(longitude);
            }
            if (review) {
                updateFields.push("review = ?");
                updateValues.push(review);
            }

            updateValues.push(id);

            const [result] = await connection.query(
                `UPDATE hotspots SET ${updateFields.join(", ")} WHERE id = ?`,
                updateValues
            );

            connection.release();

            if (result.affectedRows === 0) {
                return res.status(404).json({ error: "Hotspot not found" });
            }

            res.json({ message: "Hotspot updated successfully" });
        } catch (innerError) {
            connection.release();
            return res.status(500).json({ error: innerError.message });
        }
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}