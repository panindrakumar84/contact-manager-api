import express from "express";
import * as contactController from "@controllers/contact.controller";
import { authenticateJWT } from "@/middlewares/auth.middleware";

const router = express.Router();

router.use(authenticateJWT);

router.post("/contacts", contactController.createContact);
router.get("/contacts", contactController.getAllContacts);
router.get("/contacts/:id", contactController.getContactById);
router.put("/contacts/:id", contactController.updateContact);
router.delete("/contacts/:id", contactController.deleteContact);

export default router;
