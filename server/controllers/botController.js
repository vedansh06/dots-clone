import { Bot } from "../models/Bot.js";

// create a new bot controller

export async function createBot(req,res) {
    const {userId}=req.body();
    return res.json({Message:"Bot Created."})
    
}

// Delete a bot and chat history

export async function deleteBot(req,res) {
    await chatSession.deleteMany({botId});
    const deleted=req.body();
    return res.json({Message:"Bot deleted."});
    
}

//Single bot for one id
export async function getBot(req,res) {
    const bot=await bot.findOne({botId});
    return res.json({Message:"Single bot for One User."});
}

