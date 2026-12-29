import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';
import { generateOtpEmailTemplate } from '../email/templates/otp-email.template';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private resend: Resend | null = null;

  constructor(private readonly configService: ConfigService) {}

  async sendOtpEmail(email: string, otp: string, userName?: string) {
    const { subject, text, html } = generateOtpEmailTemplate(otp, userName);

    // Only for local work. A server without NODE_ENV must never log OTPs.
    if (this.configService.get<string>('NODE_ENV') === 'development') {
      this.logger.log(`DEV OTP for ${email}: ${otp}`);
      if (!this.configService.get<string>('RESEND_API_KEY')) return;
    }

    await this.sendEmail({
      to: email,
      subject,
      text,
      html,
    });
  }

  async sendEmail(params: {
    to: string;
    subject: string;
    text: string;
    html: string;
    from?: string;
  }) {
    const defaultFrom = this.configService.get<string>('EMAIL_FROM');
    const fromEmail = params.from ?? defaultFrom ?? 'onboarding@resend.dev';

    try {
      const { error } = await this.getResendClient().emails.send({
        from: fromEmail,
        to: [params.to],
        subject: params.subject,
        text: params.text,
        html: params.html,
      });

      if (error) {
        this.logger.error(
          `Resend failed for ${params.to} with subject "${params.subject}"`,
          JSON.stringify(error),
        );
        throw new InternalServerErrorException('Failed to send email');
      }
    } catch (error) {
      this.logger.error(
        `Failed to send email to ${params.to} with subject "${params.subject}"`,
        error instanceof Error ? error.stack : undefined,
      );
      throw new InternalServerErrorException('Failed to send email');
    }
  }

  private getResendClient() {
    if (!this.resend) {
      const apiKey = this.configService.getOrThrow<string>('RESEND_API_KEY');
      this.resend = new Resend(apiKey);
    }

    return this.resend;
  }
}
