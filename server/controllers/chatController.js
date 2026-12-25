import {ChatSession} from '../models/chatSession.js';
import { Bot } from '../models/Bot.js';

//Chat created
export async function createChat(req,res) {
    const Bot=await Bot.findOne({ _id:req.botId});
    if(Bot==null)
    {
        return res.status(404).json({error:"Bot not found."})
    }
    let session=await ChatSession.findOne({userId:req.userId});

}

//Clear all chat 

export async function clearChat(req,res) {
    await Promise.all([ChatSession.deleteMany({userId:req.userId})]);
}

//Previous chat from file.

