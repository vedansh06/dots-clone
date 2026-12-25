import {router} from "express";
import { requireAuth } from "../middleware/auth.js";
import { clearChat,createChat } from "../controllers/chatController.js";
const chatRouter=router();
chatRouter.use(requireAuth);
chatRouter.get("/botId",createChat);

chatRouter.delete("/botId",clearChat);


export default chatRouter;
