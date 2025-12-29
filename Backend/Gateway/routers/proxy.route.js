import { Router } from "express";
import proxy from "express-http-proxy"
import { ADMINS_SERVER, CITIZENS_SERVER, REPORTS_SERVER } from "../config/index.js";

const router = Router()

router.use("/citizen",proxy(CITIZENS_SERVER))
router.use("/admin",proxy(ADMINS_SERVER))
router.use("/report",proxy(REPORTS_SERVER))

export default router