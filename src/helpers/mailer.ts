import User from "@/models/userModel.js"
import bcrypt from "bcryptjs"
import nodemailer from "nodemailer"

interface EmailOptions {
    email: string;
    emailType: "VERIFY" | "RESET";
    userId: string;
}

const sendEmail = async ({email, emailType, userId}: EmailOptions) => {
    try {
        const hashedToken = await bcrypt.hash(userId.toString(), 10)
        if (emailType === "VERIFY") {
            await User.findByIdAndUpdate(userId, {
                verifyToken: hashedToken,
                verifyTokenExpiry: Date.now() + 3600000,
            })
        } else if (emailType === "RESET") {
            await User.findByIdAndUpdate(userId, {
                forgotPasswordToken: hashedToken,
                forgotPasswordExpiry: Date.now() + 3600000,
            })
        }

        // Looking to send emails in production? Check out our Email API/SMTP product!
        const transport = nodemailer.createTransport({
        host: "sandbox.smtp.mailtrap.io",
        port: 2525,
        auth: {
            user: "1aa0c8f19693e2",
            pass: "f3a44c89264208"
        }
        });

        const mailOptions = {
            from: "memonyasin2007@gmail.com",
            to: email,
            subject: emailType === "VERIFY" ? "Verify your email" : "Reset your password",
            html: `<p>Click <a href="${process.env.domain_name}/verifyemail?token=${hashedToken}&id=${userId}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}. This link expires in 1 hour.</p>`
        }

        const mailResponse = await transport.sendMail(mailOptions)
        return mailResponse
    } catch (err: unknown) {
        const error = err as { message?: string };
        throw new Error(error.message || 'Email sending failed')
    }
}

export default sendEmail