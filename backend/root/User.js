import express from "express";
import {getUsers, Register, Login, Logout } from "../controllers/User.js";
import { verifyToken } from '../middleware/VerifyToken.js';
import { RefreshToken } from '../controllers/RefreshToken.js';
const router =express.Router();

router.get('/users', verifyToken, getUsers);
router.post('/register', Register);
router.post('/login', Login);
router.get('/token', RefreshToken);
router.delete('/logout', Logout);

export default router;
