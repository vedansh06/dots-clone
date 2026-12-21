import mongoose from 'mongoose';

const botSchema=new mongoose.Schema(
{

name:{required:true,trim:true,type:String,maxlength:50},
avatar:{type:String,default:""},
description:{type:String,default:"",trim:true,maxlength:50},
instructions:{type:String,default:"",trim:true,maxlength:50},
enabledTools:{imageGeneration:{type:Boolean,default:false},webSearch:{type:Boolean,default:true},
apiRequests:{type:Boolean,default:false}
},

},
{timestamps:true},
);
export const Bot = mongoose.model("Bot", botSchema);