-- Up Migration

-- EScreate users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- alter contacts table to add foreign key
ALTER TABLE contacts
ADD COLUMN user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE;


-- Down Migration

-- delete user_id foreign key in contacts table
ALTER TABLE contacts
DROP COLUMN user_id;

-- delete users table
DROP TABLE IF EXISTS users;
