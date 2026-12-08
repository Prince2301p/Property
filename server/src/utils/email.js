import nodemailer from 'nodemailer';

let cachedTransporter = null;

async function getTransporter() {
  if (cachedTransporter) return cachedTransporter;

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    cachedTransporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
    return cachedTransporter;
  }

  // Safe local fallback using JSON transport so dev environments never fail
  cachedTransporter = nodemailer.createTransport({
    jsonTransport: true
  });
  return cachedTransporter;
}

export const sendEmailNotification = async ({ to, subject, html, text }) => {
  try {
    const transporter = await getTransporter();
    const info = await transporter.sendMail({
      from: `"Property" <${process.env.SMTP_USER || 'no-reply@property.com'}>`,
      to: to || process.env.ADMIN_EMAIL || 'info@property.com',
      subject,
      text: text || subject,
      html
    });
    if (!process.env.SMTP_HOST) {
      console.log(`[Email Notification Preview] To: ${to || 'admin'} | Subject: ${subject}`);
    }
    return { ok: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email notification error:', error.message);
    return { ok: false, error: error.message };
  }
};
