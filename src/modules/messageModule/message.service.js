

export const sendMessage= async(req,res,next)=>{
    const {body,images,to}=req.body;
    const from=req.user._id;

    if(!body && (!images || images.length===0)){
        throw new Error("Message body or images are required", { cause: 400 });
    }

    const message=new MessageModel({
        body,
        images,
        from,
        to
    });
    await message.save();
    return successResponse(res,"Message sent successfully",message);
}

export const getMessagesBetweenUsers= async(req,res,next)=>{
    const userId1=req.user._id;
    const userId2=req.params.userId;
    const messages=await MessageModel.find({
        $or:[
            {from:userId1,to:userId2},
            {from:userId2,to:userId1}
        ]
    }).sort({createdAt:1});
    return successResponse(res,"Messages fetched successfully",messages);
}

