// lib/email.ts
import nodemailer from "nodemailer";

// Create transporter with environment variables
export async function sendOtpToTheUser(email: string, otp: string, purpose: string) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'pwnishp.tech@gmail.com', // Your Gmail address
      pass: 'dceg juzy zltt uphm' // Generated App Password (removed extra space)
    }
  });

  // Define the HTML template
  const html = `
    <html>
      <body style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 20px; border-radius: 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
          <h1 style="color: #333333;">OTP for ${purpose}</h1>
          <p style="color: #666666;">Hello,</p>
          <p style="color: #666666;">Your OTP for ${purpose} is:</p>
          <p style="font-size: 24px; font-weight: bold; color: #007bff;">${otp}</p>
          <p style="color: #666666;">Please use it to complete your ${purpose} process.</p>
          <p style="color: #666666; font-size: 12px; margin-top: 20px;">This is an automated email. Please do not reply.</p>
        </div>
      </body>
    </html>
  `;

  // Configure mail options with HTML
  const mailOptions = {
    from: `Mr Brave World`,
    to: email,
    subject: `Your OTP for ${purpose}`,
    html: html, // Replace 'text' with 'html'
  };

  // Send the email
  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
    return true;
  } catch (error) {
    console.log('Error: ', error);
    return false;
  }
}