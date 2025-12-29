import express from "express";
import { CitizenLoginController, CitizenLogoutController, CitizenProfilecontroller, CitizenRegisterController, getAllChatController, GetAllCitizenController, getChatRoomIdController, GetCitizenController, MakeChatController } from "../controller/Citizen.controller.js";
import { AuthMiddleware } from "../middlewares/Auth.middleware.js";
import { CitizenLoginValidators, CitizenRegisterValidators } from "../validators/Citizens.Validators.js";

const router = express.Router()

router.post("/register",CitizenRegisterValidators,CitizenRegisterController)

router.post("/login",CitizenLoginValidators,CitizenLoginController)

router.get("/profile",AuthMiddleware,CitizenProfilecontroller)

router.get("/logout",AuthMiddleware,CitizenLogoutController)

router.get('/get-citizen/:id',GetCitizenController)

router.get("/all-citizens",GetAllCitizenController)

router.post('/make-chat',MakeChatController)

router.get("/get-all-chats/:id",getAllChatController)

router.get('/get-chat-room-id/:currentUser/:secondUser',getChatRoomIdController)

export default router;