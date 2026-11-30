import { pool } from "../config/db.js"

export const saveMessage = async(
    senderId: string,
    message: string
) => {
    const result = await pool.query(
        `INSERT INTO messages (sender_id, text)
        VALUES ($1, $2)
        RETURNING id, sender_id, text, created_at`,
        [senderId, message]
    );

    return result.rows[0];
}