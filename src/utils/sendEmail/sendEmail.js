import nodemailer from 'nodemailer';


 export  const sendEmail =async  (  email, html) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",   
    port: "465",
    secure: true, 
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  try {
    const info = await transporter.sendMail({

      from: `"FromSomeone" <${process.env.EMAIL_USER}>`, 
      to: email,
      subject: "Email Verification",
      html: html

    });
    console.log('Email sent:', info.response);
  } catch (error) {
    console.error('Error sending email:', error);
  }
}