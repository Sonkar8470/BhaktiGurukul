export function generateOtpEmailTemplate(otp: string, userName?: string): {
  subject: string;
  html: string;
  text: string;
} {
  const safeUserName =
    userName && userName.trim().length > 0 ? userName.trim() : 'Dear User';
  const subject = 'Your BhaktiGurukul Verification OTP';

  const text = `Hello ${safeUserName},

Your BhaktiGurukul verification OTP is:

${otp}

This OTP is valid for 10 minutes.
Do not share this OTP with anyone.

If you did not request this, please ignore this email.

BhaktiGurukul Team`;

  const html = `<div style="background:#f7f3ed;padding:24px;font-family:Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #eadfce;">
    <div style="background:#d97706;padding:20px;text-align:center;color:#ffffff;">
      <h1 style="margin:0;font-size:24px;">BhaktiGurukul</h1>
      <p style="margin:6px 0 0;font-size:14px;">Spiritual Learning &amp; Wisdom</p>
    </div>

    <div style="padding:32px;text-align:center;">
      <h2 style="margin:0 0 16px;color:#333333;">Email Verification</h2>

      <p style="font-size:16px;color:#555555;margin:0 0 20px;">
        Hello ${safeUserName},
      </p>

      <p style="font-size:16px;color:#555555;margin:0 0 20px;">
        Your One-Time Password (OTP) is:
      </p>

      <div style="font-size:34px;font-weight:bold;letter-spacing:8px;color:#d97706;background:#fff7ed;border:1px dashed #d97706;border-radius:10px;padding:18px;margin:24px auto;max-width:280px;">
        ${otp}
      </div>

      <p style="font-size:14px;color:#666666;margin:0 0 10px;">
        This OTP is valid for <strong>10 minutes</strong>.
      </p>

      <p style="font-size:14px;color:#b45309;margin:0;">
        Do not share this OTP with anyone.
      </p>
    </div>

    <div style="background:#f9fafb;padding:18px;text-align:center;border-top:1px solid #eeeeee;">
      <p style="font-size:13px;color:#777777;margin:0 0 8px;">
        If you did not request this, please ignore this email.
      </p>
      <p style="font-size:13px;color:#777777;margin:0;">
        BhaktiGurukul Team
      </p>
    </div>
  </div>
</div>`;

  return {
    subject,
    html,
    text,
  };
}
