
import { Schema } from "mongoose";
import {imageSchema} from "./user.model"

const messageSchema = new Schema({
    body:{
        type:string,
        required:function(){
            if(this.images.length()>0)
            {
                return false;
            }
            return true;
        }
    }
    ,
from:{
    type:Schema.Types.ObjectId,
    ref:'User',

},
to:{
    type:Schema.Types.ObjectId,
    ref:'User',
},
},
{
    timestamps:true
}
);  

export const MessageModel= model('Message',messageSchema);