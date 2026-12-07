CREATE TABLE task_comments (
    id SERIAL PRIMARY KEY,
    task_id INTEGER NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    comment TEXT NOT NULL CHECK (LENGTH(TRIM(comment)) > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

UPDATE projects
SET name = $1, description = $2, updated_at = NOW()
WHERE id = $3
RETURNING id, name, description, owner_id, created_at, updated_at;