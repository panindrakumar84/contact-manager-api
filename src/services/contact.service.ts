import { User } from "./../models/user.types";
import * as contactRepo from "@repositories/contact.repository";
import { Contact, GetContactOptions } from "@models/contact.types";

export const createContact = async (
  contact: Omit<Contact, "userId" | "id" | "created_at" | "updated_at">,
  userId: number
): Promise<Contact> => {
  return contactRepo.createContact(contact, userId);
};

export const getAllContacts = async (
  options: GetContactOptions = {},
  userId: number
): Promise<Contact[]> => {
  return contactRepo.getAllContacts(options, userId);
};

export const getContactById = async (id: number): Promise<Contact | null> => {
  return contactRepo.getContactById(id);
};

export const updateContact = async (
  id: number,
  contact: Partial<Omit<Contact, "id" | "created_at" | "updated_at">>,
  userId: number
): Promise<Contact | null> => {
  return contactRepo.updateContact(id, contact, userId);
};

export const deleteContact = async (
  id: number,
  userId: number
): Promise<boolean> => {
  return contactRepo.deleteContact(id, userId);
};
