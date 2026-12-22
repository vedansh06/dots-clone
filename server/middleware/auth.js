
import {User} from "../models";
import  jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export async function requireAuth(req,res) {
    try{
     const token =req.token();
     if(token==null){
        return res.status(401).json({message:"Invalid token"});
     }
       if(!User){
           return res.status(401).json({message:"User not found"});
     
        }

    }
    catch(error)
    {

     return res.status(401).json({message:"Internal error"});
     

    }
}



