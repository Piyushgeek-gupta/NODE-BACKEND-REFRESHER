import express from "express";

import { getContacts } from "../controller/contactController.js";
const contactRouter = express.Router();

contactRouter.get("/", getContacts);
contactRouter.get("/", getContacts);
contactRouter.get("/", getContacts);
contactRouter.get("/", getContacts);
contactRouter.get("/", getContacts);


export default contactRouter;