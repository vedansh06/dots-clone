import {router} from "express";
import { requireAuth } from "../middleware/auth.js";

const authRouter=router();

authRouter.post("/login",login);

authRouter.post("/signup",signup);

authRouter.post("/logout",logout);
authRouter.get("/me",requireAuth,me);
export default authRouter;
