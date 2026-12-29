import { MigrationInterface, QueryRunner } from 'typeorm';

/** Standard -> Subject -> Chapter -> Lesson -> Lesson items. */
export class CreateLearningTables1798500100000 implements MigrationInterface {
  name = 'CreateLearningTables1798500100000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE language_enum AS ENUM ('en', 'hi', 'mr')`,
    );
    await queryRunner.query(`
      CREATE TYPE lesson_item_type_enum AS ENUM (
        'video', 'reading', 'story', 'image', 'activity', 'download'
      )
    `);

    await queryRunner.query(`
      CREATE TABLE standards (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        number INT NOT NULL UNIQUE CHECK (number BETWEEN 1 AND 12),
        description JSONB,
        is_active BOOLEAN NOT NULL DEFAULT TRUE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    // Standards 1-9 as in the client's document. Standard 10 is one more row.
    await queryRunner.query(
      `INSERT INTO standards (number) SELECT generate_series(1, 9)`,
    );

    for (const [table, parent, parentTable, extra] of [
      ['subjects', 'standard_id', 'standards', ''],
      ['chapters', 'subject_id', 'subjects', ''],
      [
        'lessons',
        'chapter_id',
        'chapters',
        'is_preview BOOLEAN NOT NULL DEFAULT FALSE,',
      ],
    ]) {
      await queryRunner.query(`
        CREATE TABLE ${table} (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          ${parent} UUID NOT NULL REFERENCES ${parentTable}(id) ON DELETE RESTRICT,
          title JSONB NOT NULL CHECK (COALESCE(title->>'en', '') <> ''),
          description JSONB,
          ${extra}
          status content_status_enum NOT NULL DEFAULT 'draft',
          sort_order INT NOT NULL DEFAULT 0,
          deleted_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `);
      await queryRunner.query(
        `CREATE INDEX idx_${table}_parent ON ${table}(${parent}, sort_order)`,
      );
    }

    await queryRunner.query(`
      CREATE TABLE lesson_items (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
        type lesson_item_type_enum NOT NULL,
        language language_enum NOT NULL,
        title VARCHAR(500) NOT NULL,
        body TEXT,
        media_url TEXT,
        sort_order INT NOT NULL DEFAULT 0,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await queryRunner.query(
      `CREATE INDEX idx_lesson_items_lesson ON lesson_items(lesson_id, language, sort_order)`,
    );

    for (const table of [
      'standards',
      'subjects',
      'chapters',
      'lessons',
      'lesson_items',
    ]) {
      await queryRunner.query(`
        CREATE TRIGGER trg_${table}_updated_at
        BEFORE UPDATE ON ${table}
        FOR EACH ROW EXECUTE FUNCTION set_updated_at()
      `);
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    for (const table of [
      'lesson_items',
      'lessons',
      'chapters',
      'subjects',
      'standards',
    ]) {
      await queryRunner.query(`DROP TABLE ${table}`);
    }
    await queryRunner.query(`DROP TYPE lesson_item_type_enum`);
    await queryRunner.query(`DROP TYPE language_enum`);
  }
}
