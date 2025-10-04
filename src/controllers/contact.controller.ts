import { NextFunction, Request, Response } from "express";
import * as contactService from "@services/contact.service";
import {
  createContactSchema,
  updateContactSchema,
} from "@/validations/contact.validation";
import z from "zod";
import { AuthRequest } from "@/middlewares/auth.middleware";

export const createContact = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.userId;
    const validatedData = createContactSchema.parse(req.body);
    const contact = await contactService.createContact(validatedData, userId);
    res.status(201).json({ contact });
  } catch (error) {
    next(error);
    // if (error instanceof z.ZodError) {

    //   return res.status(400).json({ errors: error.issues });
    // }
    // console.error("Create Contact error: ", error);
    // res.status(500).json({ message: "Internal Server Error" });
  }
};
export const getAllContacts = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.userId;
    const { page, limit, search, sortBy } = req.query;
    const orderParam = req.query.order === "desc" ? "desc" : "asc";
    const options = {
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
      search: search ? String(search) : undefined,
      sortBy: sortBy
        ? (String(sortBy) as "name" | "email" | "created_at" | "id")
        : undefined,
      order: orderParam as "asc" | "desc",
    };
    const contacts = await contactService.getAllContacts(options, userId);
    res.status(200).json({ contacts });
  } catch (error) {
    next(error);
    // console.error("Get Contacts error: ", error);
    // res.status(500).json({ message: "Internal Server Error" });
  }
};
export const getContactById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const contact = await contactService.getContactById(id);
    if (!contact) {
      res.status(404).json({ message: "Contact not found" });
      return;
    }
    res.json({ contact });
  } catch (error) {
    console.error("Get Contact ID error: ", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateContact = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.userId;
    const validatedData = updateContactSchema.parse(req.body);
    const id = Number(req.params.id);
    const contact = await contactService.updateContact(
      id,
      validatedData,
      userId
    );
    if (!contact) {
      res.status(404).json({ message: "Contact not found" });
      return;
    }
    res.json(contact);
  } catch (error) {
    next(error);
    // if (error instanceof z.ZodError) {
    //   return res.status(400).json({ errors: error.issues });
    // }
    // console.error("Update Contact error: ", error);
    // res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteContact = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.user!.userId;
    const id = Number(req.params.id);
    const deleted = await contactService.deleteContact(id, userId);
    if (!deleted) {
      res.status(404).json({ message: "Contact not found" });
      return;
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
