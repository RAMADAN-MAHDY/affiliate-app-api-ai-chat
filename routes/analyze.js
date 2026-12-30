import express from "express";
import analizeController from '../controllers/analizeController.js'
import {authMiddleware} from '../middleware/authMiddleware.js'
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

const router = express.Router();


router.post("/", authMiddleware, analizeController);

