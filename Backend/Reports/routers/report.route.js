import { Router } from "express";
import { CreateReportController, GetAllReportsController, GetPendingReportsController, GetprogressReportsController, GetresolvedReportsController, updateReportsStatusController } from "../controllers/report.controller.js";
import { CreateReportValidator } from "../Validators/report.validator.js";
const router = Router()

router.post("/create-report",CreateReportValidator,CreateReportController)

router.get('/get-all-reports',GetAllReportsController)

router.get("/get-pending-reports",GetPendingReportsController)

router.get("/get-progress-reports",GetprogressReportsController)

router.get("/get-resolved-reports",GetresolvedReportsController)

router.put("/update-report-status/:id",updateReportsStatusController)

export default router