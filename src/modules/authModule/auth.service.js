import UserModel from '../../DB/models/user.model.js';
import { successResponse } from '../../utils/success.res.js';
import jwt from 'jsonwebtoken';
import bcrypt, { hash } from 'bcrypt';
import { template } from '../../utils/sendEmail/generateHTML.js';
import emailEmitter from '../../utils/sendEmail/emailEvents.js/index.js';
import { RevokeTokenModel } from '../../DB/models/revokeToken.model.js';

export const signup= async(req,res)=>{
    const {
        name,
        email,
        password
    } = req.body;   

    const isUserExists= await UserModel.findOne({email});
    if(isUserExists){
      throw new Error("User already exists",{cause: 400});   
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    emailEmitter.emit('confirmEmail', {
        email,
        userName: name,
        otp
    });

    const user = await UserModel.create({
        name,
        email,
        password,
        role: req.body.role || 'user',
        otp: hash(otp)
    });


    emailEmitter.emit('sendEmail', {
        email: user.email,
        html: template(user.otp, user.name, "Email Verification")
    });
    return successResponse(res, "User created successfully", user, 201);
}

export const login = async(req,res)=>
{
    const {
        email,
        password
    } = req.body;

    const user = await UserModel.findOne({email});
    if(!user){
      throw new Error("Invalid email or password",{cause: 400});
    }
    
    // Check if email is verified before allowing login
    if (!user.isVerified) {
        throw new Error("Please verify your email before logging in", {cause: 403});
    }
    
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){   
        throw new Error("Invalid email or password",{cause: 400});
    }

    let secretKey;
    if (user.role === 'admin') {
        secretKey = process.env.JWT_SECRET_ADMIN;
    }
    else {
        secretKey = process.env.JWT_SECRET_USER;
    }

    const token = jwt.sign({ id: user._id }, secretKey, { expiresIn: process.env.JWT_EXPIRATION });

    const refreshToken = jwt.sign({ id: user._id }, secretKey, { expiresIn: process.env.JWT_REFRESH_EXPIRATION });

    return successResponse(res, "Login successful", { user, token, refreshToken });
}

export const refreshToken = async (req, res) => {
    const { Authorization } = req.headers;
    if (!Authorization || !Authorization.startsWith('Bearer ')) {
        throw new Error("Invalid token", { cause: 401 });
    }

           let secretKey;
    if (user.role === 'admin') {
        secretKey = process.env.JWT_SECRET_ADMIN;
    }
    else {
        secretKey = process.env.JWT_SECRET_USER;
    }
    
    const token = Authorization.split(' ')[1];
    jwt.verify(token, secretKey, (err, decoded) => {
        if (err) {
            throw new Error("Invalid token", { cause: 401 });
        }
        req.user = decoded;

        const newToken = jwt.sign({ id: req.user.id }, secretKey, { expiresIn: process.env.JWT_EXPIRATION });
       return successResponse(res, "Token refreshed successfully", { token: newToken });
    });
}

export const confirmEmail = async(req,res,next)=> {
    const { otp , email } = req.body;
    const user = await UserModel.findOne({ email: email });
    if (!user) {
        throw new Error("User not found", { cause: 404 });
    }

    if (user.otp !== otp) {
        throw new Error("Invalid OTP", { cause: 400 });
    }

    user.isVerified = true;
    await user.save();

    return successResponse(res, "Email verified successfully", user);
}

export const updatePassword = async(req,res,next)=>{
    const { newPassword } = req.body;
    const user = req.user;

    if(compare(newPassword, user.password)){
        throw new Error("New password must be different from the old password", { cause: 400 });
    }

    for (let oldPassword of user.oldPasswords) {
        if (compare(newPassword, oldPassword)) {
            throw new Error("New password must not match any of the last 5 passwords", { cause: 400 });
        }
    }

    user.oldPasswords.push(user.password);
    if (user.oldPasswords.length > 5) {
        user.oldPasswords.shift();
    }
    user.password = newPassword;
    await user.save();

    return successResponse(res, "Password updated successfully");
}


export const logout     = async(req,res,next)=>{
 const tokenData= req.decoded;
 const user=req.user;
 await RevokeTokenModel.create({
    userId: user._id,
    jwt: tokenData,
    expireIn: new Date(Date.now() + 3600000), // 1 hour expiration
}   );
 return successResponse(res, "Logged out successfully");
}


export const logoutAllDevices = async(req,res,next)=>{
    const user=req.user;
user.changedCredentialsAt = Date.now();
await user.save();
    return successResponse(res, "Logged out from all devices successfully");
}