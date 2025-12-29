import express from "express";
import { adminLoginValidator, adminRegisterValidator } from "../validators/admin.validator.js";
import { adminLoginController, adminLogoutController, adminProfilecontroller, adminRegisterController, GetAdminController, NewAdminController, verifiedAdminController } from "../controllers/admin.controller.js";
import { AuthMiddlewares } from "../middlewares/Auth.middlewares.js";
import { authorizeSuperadmin } from "../middlewares/superAdmin.auth.middleware.js";
const router = express.Router()

router.post("/register",adminRegisterValidator,adminRegisterController)

router.post("/login",adminLoginValidator,adminLoginController)

router.get("/profile",AuthMiddlewares,adminProfilecontroller)

router.get("/logout",AuthMiddlewares,adminLogoutController)

router.get('/get-admin/:id',GetAdminController)

router.get("/new-admins",AuthMiddlewares,authorizeSuperadmin,NewAdminController)

router.put('/verified',AuthMiddlewares,authorizeSuperadmin,verifiedAdminController)

export default router;