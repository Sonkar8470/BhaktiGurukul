import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  ContactQueryDto,
  CreateContactDto,
  UpdateContactDto,
} from './dto/contact.dto';
import { ContactSubmission } from './entities/contact-submission.entity';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactSubmission)
    private readonly submissions: Repository<ContactSubmission>,
  ) {}

  async submit(body: CreateContactDto, ip: string | null) {
    const saved = await this.submissions.save(
      this.submissions.create({
        ...body,
        phone: body.phone ?? null,
        ip_address: ip,
      }),
    );
    const { id, name, email, phone, subject, message, is_read, created_at } =
      saved;
    return { id, name, email, phone, subject, message, is_read, created_at };
  }

  async list({ page, limit, unread_only }: ContactQueryDto) {
    const [items, total] = await this.submissions.findAndCount({
      where: unread_only ? { is_read: false } : {},
      order: { created_at: 'DESC', id: 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { items, total, page, limit };
  }

  async update(id: string, body: UpdateContactDto) {
    const item = await this.submissions.findOne({ where: { id } });
    if (!item) throw new NotFoundException('Message not found');
    if (body.is_read !== undefined) item.is_read = body.is_read;
    if (body.admin_notes !== undefined) item.admin_notes = body.admin_notes;
    return this.submissions.save(item);
  }
}
