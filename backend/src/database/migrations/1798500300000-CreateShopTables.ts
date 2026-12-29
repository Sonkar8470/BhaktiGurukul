import { MigrationInterface, QueryRunner } from 'typeorm';

/** Shop products, and the orders visitors place for them. */
export class CreateShopTables1798500300000 implements MigrationInterface {
  name = 'CreateShopTables1798500300000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TYPE order_status_enum AS ENUM (
        'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'
      )
    `);

    await queryRunner.query(`
      CREATE TABLE products (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        slug VARCHAR(300) NOT NULL UNIQUE,
        title VARCHAR(300) NOT NULL,
        description TEXT NOT NULL,
        category VARCHAR(100) NOT NULL,
        price_inr NUMERIC(10,2) NOT NULL CHECK (price_inr > 0),
        old_price_inr NUMERIC(10,2) CHECK (old_price_inr > price_inr),
        cover_image_url TEXT,
        status content_status_enum NOT NULL DEFAULT 'draft',
        sort_order INT NOT NULL DEFAULT 0,
        deleted_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await queryRunner.query(
      `CREATE INDEX idx_products_status_order ON products(status, sort_order)`,
    );

    await queryRunner.query(`
      CREATE TABLE orders (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        order_number INT GENERATED ALWAYS AS IDENTITY (START WITH 1001) UNIQUE,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        address VARCHAR(500) NOT NULL,
        total_inr NUMERIC(14,2) NOT NULL,
        status order_status_enum NOT NULL DEFAULT 'pending',
        admin_notes TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await queryRunner.query(
      `CREATE INDEX idx_orders_status_number ON orders(status, order_number)`,
    );

    await queryRunner.query(`
      CREATE TABLE order_items (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
        product_id UUID REFERENCES products(id) ON DELETE SET NULL,
        title VARCHAR(300) NOT NULL,
        price_inr NUMERIC(10,2) NOT NULL,
        quantity INT NOT NULL CHECK (quantity > 0)
      )
    `);
    await queryRunner.query(
      `CREATE INDEX idx_order_items_order ON order_items(order_id)`,
    );

    for (const table of ['products', 'orders']) {
      await queryRunner.query(`
        CREATE TRIGGER trg_${table}_updated_at
        BEFORE UPDATE ON ${table}
        FOR EACH ROW EXECUTE FUNCTION set_updated_at()
      `);
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    for (const table of ['order_items', 'orders', 'products']) {
      await queryRunner.query(`DROP TABLE ${table}`);
    }
    await queryRunner.query(`DROP TYPE order_status_enum`);
  }
}
