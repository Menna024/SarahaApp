import { EventEmitter } from "events";
import { template } from "./generateHTML.js";
import { sendEmail } from "./sendEmail.js";
const emailEmitter = new EventEmitter();

emailEmitter.on("confirmEmail",async ({email,userName,otp}) => {
    const html= template(otp, userName, "Email Verification");
    await sendEmail(email, html);

});

export default emailEmitter;
