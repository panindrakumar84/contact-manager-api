import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof ZodError) {
    return res.status(400).json({ errors: err.issues });
  }
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Internal Server Error" });
}
