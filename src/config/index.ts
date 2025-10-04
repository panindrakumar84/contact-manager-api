import dotenv from "dotenv";

dotenv.config();

export const config = {
  database: {
    connectionString: process.env.DATABASE_URL || "",
  },
  jwtSecret: process.env.JWT_SECRET || "dev_secret",
  port: process.env.PORT ? parseInt(process.env.PORT) : 3000,
};
