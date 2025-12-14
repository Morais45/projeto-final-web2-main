import { Pool } from '@neondatabase/serverless';

const connectionString = process.env.DATABASE_URL || "postgresql://neondb_owner:npg_1DMcZgi5IoyR@ep-silent-queen-acr0svst-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require";
export const pool = new Pool({ connectionString });

export async function getEvents() {
	const { rows } = await pool.query('SELECT * FROM events ORDER BY date DESC');
	return rows;
}

export async function createEvent({ title, date, time }) {
	const { rows } = await pool.query(
		'INSERT INTO events (title, date, time) VALUES ($1, $2, $3) RETURNING *',
		[title, date, time]
	);
	return rows[0];
}

export async function completeEvent(eventId) {
	const client = await pool.connect();
	try {
		await client.query('BEGIN');
		const { rows } = await client.query('SELECT * FROM events WHERE id = $1 FOR UPDATE', [eventId]);
		if (rows.length === 0) {
			throw new Error('Evento não encontrado');
		}
		const event = rows[0];

		const { rows: completedRows } = await client.query(
			'INSERT INTO completed_events (event_id, title, date, time) VALUES ($1, $2, $3, $4) RETURNING *',
			[eventId, event.title, event.date, event.time]
		);

		await client.query('DELETE FROM events WHERE id = $1', [eventId]);

		await client.query('COMMIT');
		return completedRows[0];
	} catch (err) {
		await client.query('ROLLBACK');
		throw err;
	} finally {
		client.release();
	}
}

export async function getCompletedEvents() {
	const { rows } = await pool.query('SELECT * FROM completed_events ORDER BY completed_at DESC');
	return rows;
}

export async function deleteEvent(eventId) {
	const { rows } = await pool.query('DELETE FROM events WHERE id = $1 RETURNING *', [eventId]);
	return rows[0];
}