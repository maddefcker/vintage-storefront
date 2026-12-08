import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261208213503 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "vintage_product" ("id" text not null, "designer" text null, "period" text null, "material" text null, "condition" text null, "condition_description" text null, "style" text null, "origin" text null, "dimensions" text null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "vintage_product_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_vintage_product_deleted_at" ON "vintage_product" ("deleted_at") WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "vintage_product" cascade;`);
  }

}
