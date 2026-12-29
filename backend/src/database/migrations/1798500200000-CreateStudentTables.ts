import { MigrationInterface, QueryRunner } from 'typeorm';

/** Parents, their children, and a record of each consent. */
export class CreateStudentTables1798500200000 implements MigrationInterface {
  name = 'CreateStudentTables1798500200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE learning_mode_enum AS ENUM ('online', 'offline')`,
    );
    await queryRunner.query(`
      CREATE TYPE student_status_enum AS ENUM (
        'pending', 'active', 'rejected', 'suspended'
      )
    `);

    await queryRunner.query(`
      CREATE TABLE guardians (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(100) NOT NULL,
        mobile VARCHAR(20) NOT NULL UNIQUE,
        mobile_verified_at TIMESTAMPTZ,
        email VARCHAR(255),
        preferred_language language_enum NOT NULL DEFAULT 'en',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    await queryRunner.query(`
      CREATE TABLE students (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        guardian_id UUID NOT NULL REFERENCES guardians(id) ON DELETE RESTRICT,
        standard_id UUID NOT NULL REFERENCES standards(id) ON DELETE RESTRICT,
        full_name VARCHAR(100) NOT NULL,
        date_of_birth DATE NOT NULL,
        gender VARCHAR(30),
        school_name VARCHAR(200),
        mobile VARCHAR(20),
        city VARCHAR(100) NOT NULL,
        state VARCHAR(100) NOT NULL,
        learning_mode learning_mode_enum NOT NULL,
        status student_status_enum NOT NULL DEFAULT 'pending',
        approved_by_id UUID REFERENCES admin_users(id) ON DELETE SET NULL,
        approved_at TIMESTAMPTZ,
        deleted_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await queryRunner.query(
      `CREATE INDEX idx_students_guardian ON students(guardian_id)`,
    );
    await queryRunner.query(
      `CREATE INDEX idx_students_standard_status ON students(standard_id, status)`,
    );

    await queryRunner.query(`
      CREATE TABLE guardian_consents (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        guardian_id UUID NOT NULL REFERENCES guardians(id) ON DELETE CASCADE,
        student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
        purpose VARCHAR(50) NOT NULL,
        text_version VARCHAR(50) NOT NULL,
        granted_at TIMESTAMPTZ NOT NULL,
        withdrawn_at TIMESTAMPTZ,
        ip_address INET,
        user_agent TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await queryRunner.query(
      `CREATE INDEX idx_guardian_consents_student ON guardian_consents(student_id, purpose)`,
    );

    for (const table of ['guardians', 'students']) {
      await queryRunner.query(`
        CREATE TRIGGER trg_${table}_updated_at
        BEFORE UPDATE ON ${table}
        FOR EACH ROW EXECUTE FUNCTION set_updated_at()
      `);
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    for (const table of ['guardian_consents', 'students', 'guardians']) {
      await queryRunner.query(`DROP TABLE ${table}`);
    }
    await queryRunner.query(`DROP TYPE student_status_enum`);
    await queryRunner.query(`DROP TYPE learning_mode_enum`);
  }
}
