import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOtpAttemptLimit1798500000000 implements MigrationInterface {
  name = 'AddOtpAttemptLimit1798500000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE admin_users
        ADD COLUMN email_otp_attempts INT NOT NULL DEFAULT 0,
        ADD COLUMN email_otp_locked_until TIMESTAMPTZ
    `);

    // Opening a post adds a view; that must not change its "last updated" date.
    await queryRunner.query(
      `DROP TRIGGER trg_blog_posts_updated_at ON blog_posts`,
    );
    await queryRunner.query(`
      CREATE TRIGGER trg_blog_posts_updated_at
      BEFORE UPDATE ON blog_posts
      FOR EACH ROW
      WHEN (OLD.view_count IS NOT DISTINCT FROM NEW.view_count)
      EXECUTE FUNCTION set_updated_at()
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP TRIGGER trg_blog_posts_updated_at ON blog_posts`,
    );
    await queryRunner.query(`
      CREATE TRIGGER trg_blog_posts_updated_at
      BEFORE UPDATE ON blog_posts
      FOR EACH ROW
      EXECUTE FUNCTION set_updated_at()
    `);
    await queryRunner.query(`
      ALTER TABLE admin_users
        DROP COLUMN email_otp_attempts,
        DROP COLUMN email_otp_locked_until
    `);
  }
}
