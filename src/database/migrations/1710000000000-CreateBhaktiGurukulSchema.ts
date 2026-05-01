import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateBhaktiGurukulSchema1710000000000
  implements MigrationInterface
{
  name = 'CreateBhaktiGurukulSchema1710000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto"`);

    await queryRunner.query(`
      CREATE TYPE admin_role_enum AS ENUM (
        'SUPER_ADMIN',
        'ADMIN',
        'EDITOR'
      )
    `);

    await queryRunner.query(`
      CREATE TYPE content_status_enum AS ENUM (
        'draft',
        'published',
        'archived'
      )
    `);

    await queryRunner.query(`
      CREATE TYPE event_status_enum AS ENUM (
        'draft',
        'published',
        'cancelled',
        'completed'
      )
    `);

    await queryRunner.query(`
      CREATE TYPE teaching_type_enum AS ENUM (
        'video',
        'lecture',
        'book',
        'meditation'
      )
    `);

    await queryRunner.query(`
      CREATE TYPE media_file_type_enum AS ENUM (
        'image',
        'video',
        'document',
        'audio'
      )
    `);

    await queryRunner.query(`
      CREATE TYPE enrolment_status_enum AS ENUM (
        'pending',
        'confirmed',
        'rejected',
        'waitlisted'
      )
    `);

    await queryRunner.query(`
      CREATE TYPE activity_action_enum AS ENUM (
        'create',
        'update',
        'publish',
        'archive',
        'delete',
        'restore',
        'login',
        'logout'
      )
    `);

    await queryRunner.query(`
      CREATE TABLE admin_users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        name VARCHAR(100) NOT NULL,
        mobile VARCHAR(20) UNIQUE,
        pin_hash VARCHAR(255),
        email_verified BOOLEAN NOT NULL DEFAULT FALSE,
        must_change_pin BOOLEAN NOT NULL DEFAULT TRUE,
        email_otp_hash TEXT,
        email_otp_expires_at TIMESTAMPTZ,
        email_otp_last_sent_at TIMESTAMPTZ,
        role admin_role_enum NOT NULL DEFAULT 'ADMIN',
        avatar_url TEXT,
        failed_login_count INT NOT NULL DEFAULT 0,
        locked_until TIMESTAMPTZ,
        is_active BOOLEAN NOT NULL DEFAULT TRUE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE admin_sessions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        admin_user_id UUID NOT NULL,
        refresh_token_hash TEXT NOT NULL,
        user_agent TEXT,
        ip_address INET,
        device_name VARCHAR(255),
        expires_at TIMESTAMPTZ NOT NULL,
        revoked_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        CONSTRAINT fk_admin_sessions_admin_user
          FOREIGN KEY (admin_user_id)
          REFERENCES admin_users(id)
          ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE blog_posts (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        slug VARCHAR(300) NOT NULL UNIQUE,
        title VARCHAR(500) NOT NULL,
        excerpt TEXT,
        content JSONB NOT NULL,
        cover_image_url TEXT,
        category VARCHAR(100) NOT NULL,
        tags TEXT[] NOT NULL DEFAULT '{}',
        author_id UUID,
        author_name VARCHAR(100) NOT NULL,
        status content_status_enum NOT NULL DEFAULT 'draft',
        published_at TIMESTAMPTZ,
        meta_title VARCHAR(60),
        meta_description VARCHAR(160),
        view_count INT NOT NULL DEFAULT 0,
        deleted_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        CONSTRAINT fk_blog_posts_author
          FOREIGN KEY (author_id)
          REFERENCES admin_users(id)
          ON DELETE SET NULL
      )
    `);

    await queryRunner.query(`
      CREATE TABLE courses (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        slug VARCHAR(300) NOT NULL UNIQUE,
        title VARCHAR(500) NOT NULL,
        description TEXT NOT NULL,
        category VARCHAR(100) NOT NULL,
        duration VARCHAR(50) NOT NULL,
        price_inr NUMERIC(10, 2) NOT NULL DEFAULT 0,
        cover_image_url TEXT,
        is_featured BOOLEAN NOT NULL DEFAULT FALSE,
        status content_status_enum NOT NULL DEFAULT 'draft',
        student_count INT NOT NULL DEFAULT 0,
        sort_order INT NOT NULL DEFAULT 0,
        deleted_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE events (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        slug VARCHAR(300) NOT NULL UNIQUE,
        title VARCHAR(500) NOT NULL,
        description TEXT NOT NULL,
        event_type VARCHAR(50) NOT NULL,
        start_date TIMESTAMPTZ NOT NULL,
        end_date TIMESTAMPTZ,
        location VARCHAR(500),
        cover_image_url TEXT,
        capacity INT,
        registration_link TEXT,
        status event_status_enum NOT NULL DEFAULT 'draft',
        deleted_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE teachings (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        slug VARCHAR(300) NOT NULL UNIQUE,
        title VARCHAR(500) NOT NULL,
        type teaching_type_enum NOT NULL,
        description TEXT,
        thumbnail_url TEXT,
        resource_url TEXT,
        duration_minutes INT,
        is_featured BOOLEAN NOT NULL DEFAULT FALSE,
        status content_status_enum NOT NULL DEFAULT 'draft',
        sort_order INT NOT NULL DEFAULT 0,
        deleted_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE media_files (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        filename VARCHAR(300) NOT NULL,
        stored_path TEXT NOT NULL,
        public_url TEXT NOT NULL,
        mime_type VARCHAR(100) NOT NULL,
        file_type media_file_type_enum NOT NULL,
        size_bytes BIGINT NOT NULL,
        width INT,
        height INT,
        alt_text VARCHAR(300),
        uploaded_by_id UUID,
        deleted_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        CONSTRAINT fk_media_files_uploaded_by
          FOREIGN KEY (uploaded_by_id)
          REFERENCES admin_users(id)
          ON DELETE SET NULL
      )
    `);

    await queryRunner.query(`
      CREATE TABLE enrolment_requests (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        course_id UUID NOT NULL,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        status enrolment_status_enum NOT NULL DEFAULT 'pending',
        admin_notes TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        CONSTRAINT fk_enrolment_requests_course
          FOREIGN KEY (course_id)
          REFERENCES courses(id)
          ON DELETE CASCADE,
        CONSTRAINT uq_enrolment_course_email
          UNIQUE (course_id, email)
      )
    `);

    await queryRunner.query(`
      CREATE TABLE contact_submissions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        subject VARCHAR(200) NOT NULL,
        message TEXT NOT NULL,
        is_read BOOLEAN NOT NULL DEFAULT FALSE,
        admin_notes TEXT,
        ip_address INET,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE site_settings (
        key VARCHAR(100) PRIMARY KEY,
        value JSONB NOT NULL,
        description TEXT,
        is_public BOOLEAN NOT NULL DEFAULT FALSE,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE admin_activity_logs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        admin_user_id UUID,
        action activity_action_enum NOT NULL,
        resource_type VARCHAR(100) NOT NULL,
        resource_id UUID,
        resource_title VARCHAR(500),
        metadata JSONB NOT NULL DEFAULT '{}',
        ip_address INET,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        CONSTRAINT fk_admin_activity_logs_admin_user
          FOREIGN KEY (admin_user_id)
          REFERENCES admin_users(id)
          ON DELETE SET NULL
      )
    `);

    await queryRunner.query(`
      CREATE INDEX idx_admin_users_email
      ON admin_users(email)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_admin_users_role
      ON admin_users(role)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_admin_sessions_admin_user_id
      ON admin_sessions(admin_user_id)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_admin_sessions_expires_at
      ON admin_sessions(expires_at)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_admin_sessions_revoked_at
      ON admin_sessions(revoked_at)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_blog_posts_status_deleted_at
      ON blog_posts(status, deleted_at)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_blog_posts_category
      ON blog_posts(category)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_blog_posts_published_at
      ON blog_posts(published_at)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_blog_posts_author_id
      ON blog_posts(author_id)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_blog_posts_created_at
      ON blog_posts(created_at)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_courses_is_featured_status
      ON courses(is_featured, status)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_courses_status_deleted_at
      ON courses(status, deleted_at)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_courses_category
      ON courses(category)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_courses_sort_order
      ON courses(sort_order)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_events_start_date_status
      ON events(start_date, status)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_events_status_deleted_at
      ON events(status, deleted_at)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_events_event_type
      ON events(event_type)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_teachings_type_status
      ON teachings(type, status)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_teachings_is_featured_status
      ON teachings(is_featured, status)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_teachings_sort_order
      ON teachings(sort_order)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_media_files_file_type_created_at
      ON media_files(file_type, created_at)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_media_files_uploaded_by_id
      ON media_files(uploaded_by_id)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_media_files_deleted_at
      ON media_files(deleted_at)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_enrolment_requests_course_id
      ON enrolment_requests(course_id)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_enrolment_requests_status
      ON enrolment_requests(status)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_enrolment_requests_created_at
      ON enrolment_requests(created_at)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_contact_submissions_is_read_created_at
      ON contact_submissions(is_read, created_at)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_contact_submissions_subject
      ON contact_submissions(subject)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_contact_submissions_email
      ON contact_submissions(email)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_admin_activity_logs_admin_user_id
      ON admin_activity_logs(admin_user_id)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_admin_activity_logs_resource
      ON admin_activity_logs(resource_type, resource_id)
    `);

    await queryRunner.query(`
      CREATE INDEX idx_admin_activity_logs_created_at
      ON admin_activity_logs(created_at)
    `);

    await queryRunner.query(`
      CREATE OR REPLACE FUNCTION set_updated_at()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW.updated_at = NOW();
        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_admin_users_updated_at
      BEFORE UPDATE ON admin_users
      FOR EACH ROW
      EXECUTE FUNCTION set_updated_at()
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_admin_sessions_updated_at
      BEFORE UPDATE ON admin_sessions
      FOR EACH ROW
      EXECUTE FUNCTION set_updated_at()
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_blog_posts_updated_at
      BEFORE UPDATE ON blog_posts
      FOR EACH ROW
      EXECUTE FUNCTION set_updated_at()
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_courses_updated_at
      BEFORE UPDATE ON courses
      FOR EACH ROW
      EXECUTE FUNCTION set_updated_at()
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_events_updated_at
      BEFORE UPDATE ON events
      FOR EACH ROW
      EXECUTE FUNCTION set_updated_at()
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_teachings_updated_at
      BEFORE UPDATE ON teachings
      FOR EACH ROW
      EXECUTE FUNCTION set_updated_at()
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_enrolment_requests_updated_at
      BEFORE UPDATE ON enrolment_requests
      FOR EACH ROW
      EXECUTE FUNCTION set_updated_at()
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_site_settings_updated_at
      BEFORE UPDATE ON site_settings
      FOR EACH ROW
      EXECUTE FUNCTION set_updated_at()
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TRIGGER IF EXISTS trg_admin_sessions_updated_at ON admin_sessions`);
    await queryRunner.query(`DROP TRIGGER IF EXISTS trg_site_settings_updated_at ON site_settings`);
    await queryRunner.query(`DROP TRIGGER IF EXISTS trg_enrolment_requests_updated_at ON enrolment_requests`);
    await queryRunner.query(`DROP TRIGGER IF EXISTS trg_teachings_updated_at ON teachings`);
    await queryRunner.query(`DROP TRIGGER IF EXISTS trg_events_updated_at ON events`);
    await queryRunner.query(`DROP TRIGGER IF EXISTS trg_courses_updated_at ON courses`);
    await queryRunner.query(`DROP TRIGGER IF EXISTS trg_blog_posts_updated_at ON blog_posts`);
    await queryRunner.query(`DROP TRIGGER IF EXISTS trg_admin_users_updated_at ON admin_users`);

    await queryRunner.query(`DROP FUNCTION IF EXISTS set_updated_at`);

    await queryRunner.query(`DROP TABLE IF EXISTS admin_sessions`);
    await queryRunner.query(`DROP TABLE IF EXISTS admin_activity_logs`);
    await queryRunner.query(`DROP TABLE IF EXISTS site_settings`);
    await queryRunner.query(`DROP TABLE IF EXISTS contact_submissions`);
    await queryRunner.query(`DROP TABLE IF EXISTS enrolment_requests`);
    await queryRunner.query(`DROP TABLE IF EXISTS media_files`);
    await queryRunner.query(`DROP TABLE IF EXISTS teachings`);
    await queryRunner.query(`DROP TABLE IF EXISTS events`);
    await queryRunner.query(`DROP TABLE IF EXISTS courses`);
    await queryRunner.query(`DROP TABLE IF EXISTS blog_posts`);
    await queryRunner.query(`DROP TABLE IF EXISTS admin_users`);

    await queryRunner.query(`DROP TYPE IF EXISTS activity_action_enum`);
    await queryRunner.query(`DROP TYPE IF EXISTS enrolment_status_enum`);
    await queryRunner.query(`DROP TYPE IF EXISTS media_file_type_enum`);
    await queryRunner.query(`DROP TYPE IF EXISTS teaching_type_enum`);
    await queryRunner.query(`DROP TYPE IF EXISTS event_status_enum`);
    await queryRunner.query(`DROP TYPE IF EXISTS content_status_enum`);
    await queryRunner.query(`DROP TYPE IF EXISTS admin_role_enum`);
  }
}
