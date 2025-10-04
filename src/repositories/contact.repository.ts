import pool from "@/db/pool";
import { Contact, GetContactOptions } from "@/models/contact.types";

export const createContact = async (
  contact: Omit<Contact, "userId" | "id" | "created_at" | "updated_at">,
  userId: number
): Promise<Contact> => {
  const { name, email, phone } = contact;
  const result = await pool.query(
    `INSERT INTO contacts (name,user_id, email, phone)
    values ($1, $2, $3, $4)
    RETURNING *`,
    [name, userId, email, phone]
  );
  return result.rows[0];
};

export const getAllContacts = async (
  options: GetContactOptions = {},
  userId: number
): Promise<Contact[]> => {
  const {
    page = 1,
    limit = 10,
    search = "",
    sortBy = "id",
    order = "asc",
  } = options;

  const offset = (page - 1) * limit;

  const searchPattern = `%${search.toLowerCase()}%`;

  const result = await pool.query(
    `SELECT * FROM contacts
      WHERE LOWER(name) LIKE $1 OR LOWER(email) LIKE $1  AND user_id = $2
      ORDER BY ${sortBy} ${order.toUpperCase()}
      LIMIT $3 OFFSET $4`,
    [searchPattern, userId, limit, offset]
  );

  return result.rows;
};

export const getContactById = async (id: number): Promise<Contact | null> => {
  const result = await pool.query(`SELECT * FROM contacts WHERE id = $1`, [id]);
  return result.rows[0] || null;
};

export const updateContact = async (
  id: number,
  contact: Partial<
    Omit<Contact, "userId" | "id" | "created_id" | "updated_at">
  >,
  userId: number
): Promise<Contact | null> => {
  const { name, email, phone } = contact;
  const result = await pool.query(
    `UPDATE contacts
        SET name = COALESCE($1, name),
            email = COALESCE($2, email),
            phone = COALESCE($3, phone),
            updated_at = NOW()
        WHERE user_id = $4 AND id = $5
        RETURNING *`,
    [name, email, phone, userId, id]
  );
  return result.rows[0] || null;
};

export const deleteContact = async (
  id: number,
  userId: number
): Promise<boolean> => {
  const result = await pool.query(
    "DELETE FROM contacts WHERE user_id = $1 AND id = $2",
    [userId, id]
  );
  return result.rowCount! > 0;
};
