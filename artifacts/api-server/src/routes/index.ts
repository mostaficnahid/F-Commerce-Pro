import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import ordersRouter from "./orders";
import otpRouter from "./otp";
import oauthRouter from "./oauth";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/auth/otp", otpRouter);
router.use("/auth/oauth", oauthRouter);
router.use("/orders", ordersRouter);

export default router;
