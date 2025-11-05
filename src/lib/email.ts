import { Resend } from "resend";
import { env } from "./env";

const resend = new Resend(env.RESEND_API_KEY);

interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
}

/**
 * Send email via Resend
 */
export async function sendEmail({ to, subject, html }: SendEmailParams) {
  try {
    const { data, error } = await resend.emails.send({
      from: env.EMAIL_FROM,
      to,
      subject,
      html,
    });

    if (error) {
      console.error("Error sending email:", error);
      throw new Error(`Failed to send email: ${error.message}`);
    }

    return data;
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
}

/**
 * Email templates for Better Auth
 */
export const emailTemplates = {
  /**
   * Email verification template
   */
  verification: (url: string, userName?: string) => `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background-color: #f8f9fa; border-radius: 8px; padding: 30px; margin-bottom: 20px;">
          <h1 style="color: #1a1a1a; margin: 0 0 20px 0; font-size: 24px;">Verify your email address</h1>
          <p style="margin: 0 0 20px 0; color: #4a5568;">
            ${userName ? `Hi ${userName},` : "Hi,"}
          </p>
          <p style="margin: 0 0 20px 0; color: #4a5568;">
            Thanks for signing up! Please verify your email address by clicking the button below:
          </p>
          <a href="${url}" style="display: inline-block; background-color: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 500; margin: 20px 0;">
            Verify Email Address
          </a>
          <p style="margin: 20px 0 0 0; color: #718096; font-size: 14px;">
            Or copy and paste this URL into your browser:<br>
            <a href="${url}" style="color: #3b82f6; word-break: break-all;">${url}</a>
          </p>
          <p style="margin: 20px 0 0 0; color: #718096; font-size: 14px;">
            This link will expire in 24 hours.
          </p>
        </div>
        <p style="color: #a0aec0; font-size: 12px; text-align: center; margin-top: 30px;">
          If you didn't create an account, you can safely ignore this email.
        </p>
      </body>
    </html>
  `,

  /**
   * Password reset template
   */
  passwordReset: (url: string, userName?: string) => `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background-color: #f8f9fa; border-radius: 8px; padding: 30px; margin-bottom: 20px;">
          <h1 style="color: #1a1a1a; margin: 0 0 20px 0; font-size: 24px;">Reset your password</h1>
          <p style="margin: 0 0 20px 0; color: #4a5568;">
            ${userName ? `Hi ${userName},` : "Hi,"}
          </p>
          <p style="margin: 0 0 20px 0; color: #4a5568;">
            We received a request to reset your password. Click the button below to create a new password:
          </p>
          <a href="${url}" style="display: inline-block; background-color: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 500; margin: 20px 0;">
            Reset Password
          </a>
          <p style="margin: 20px 0 0 0; color: #718096; font-size: 14px;">
            Or copy and paste this URL into your browser:<br>
            <a href="${url}" style="color: #3b82f6; word-break: break-all;">${url}</a>
          </p>
          <p style="margin: 20px 0 0 0; color: #718096; font-size: 14px;">
            This link will expire in 1 hour.
          </p>
        </div>
        <p style="color: #a0aec0; font-size: 12px; text-align: center; margin-top: 30px;">
          If you didn't request a password reset, you can safely ignore this email. Your password will remain unchanged.
        </p>
      </body>
    </html>
  `,
};
