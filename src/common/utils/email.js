import nodemailer from "nodemailer";

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USERNAME,
    pass: process.env.SMTP_PASSWORD,
  },
});

const sendMail = async (to, subject) => {
  await transport.sendMail({
    from: process.env.SMTP_FROM_ADDRESS,
    to,
    subject,
    text: "Your account is ready.",
  });
};

const sendVerificationEmail = async (to, token) => {
  const verifyUrl = `${process.env.BASE_URL}/api/auth/verify/${token}`;

  await transport.sendMail({
    from: process.env.SMTP_FROM_ADDRESS,
    to,
    subject: "Verify your email",

    text: `
Welcome!

Please verify your email by clicking the link below:

${verifyUrl}

If you didn't create this account, you can ignore this email.
    `,
  });
};

const sendForgotPasswordEmail = async (to, token) => {
  const resetUrl = `${process.env.BASE_URL}/api/auth/reset-password/${token}`;

  await transport.sendMail({
    from: process.env.SMTP_FROM_ADDRESS,
    to,
    subject: "Reset your password",

    text: `
You requested to reset your password.

Click the link below to set a new password:
${resetUrl}

This link will expire in 15 minutes.

If you didn't request this, you can safely ignore this email.
    `,
  });
};

export { sendVerificationEmail, sendMail, sendForgotPasswordEmail };
