import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { generateOtpEmailTemplate } from '../email/templates/otp-email.template';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: nodemailer.Transporter | null = null;

  constructor(private readonly configService: ConfigService) {}

  async sendOtpEmail(email: string, otp: string, userName?: string) {
    const { subject, text, html } = generateOtpEmailTemplate(otp, userName);

    if (this.configService.get<string>('NODE_ENV') !== 'production') {
      this.logger.log(`DEV OTP for ${email}: ${otp}`);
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
    const smtpUser = this.configService.getOrThrow<string>('SMTP_USER');
    const fromEmail = params.from ?? smtpUser;

    try {
      await this.getTransporter().sendMail({
        from: fromEmail,
        to: params.to,
        subject: params.subject,
        text: params.text,
        html: params.html,
      });
    } catch (error) {
      this.logger.error(
        `Failed to send email to ${params.to} with subject "${params.subject}"`,
        error instanceof Error ? error.stack : undefined,
      );
      throw new InternalServerErrorException('Failed to send email');
    }
  }

  private getTransporter() {
    if (!this.transporter) {
      const smtpHost = this.configService.getOrThrow<string>('SMTP_HOST');
      const smtpPort = Number(this.configService.getOrThrow<string>('SMTP_PORT'));
      const smtpUser = this.configService.getOrThrow<string>('SMTP_USER');
      const smtpPass = this.configService.getOrThrow<string>('SMTP_PASS');

      this.transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });
    }

    return this.transporter;
  }
}
