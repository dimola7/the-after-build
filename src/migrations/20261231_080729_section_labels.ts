import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_page_blocks_problem" ADD COLUMN "label" varchar;
  ALTER TABLE "home_page_blocks_how_it_works" ADD COLUMN "label" varchar;
  ALTER TABLE "home_page_blocks_offers" ADD COLUMN "label" varchar;
  ALTER TABLE "home_page_blocks_proof" ADD COLUMN "label" varchar;
  ALTER TABLE "home_page_blocks_who_we_are" ADD COLUMN "label" varchar;
  ALTER TABLE "home_page_blocks_faq" ADD COLUMN "label" varchar;
  ALTER TABLE "home_page_blocks_contact" ADD COLUMN "label" varchar;
  ALTER TABLE "_home_page_v_blocks_problem" ADD COLUMN "label" varchar;
  ALTER TABLE "_home_page_v_blocks_how_it_works" ADD COLUMN "label" varchar;
  ALTER TABLE "_home_page_v_blocks_offers" ADD COLUMN "label" varchar;
  ALTER TABLE "_home_page_v_blocks_proof" ADD COLUMN "label" varchar;
  ALTER TABLE "_home_page_v_blocks_who_we_are" ADD COLUMN "label" varchar;
  ALTER TABLE "_home_page_v_blocks_faq" ADD COLUMN "label" varchar;
  ALTER TABLE "_home_page_v_blocks_contact" ADD COLUMN "label" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_page_blocks_problem" DROP COLUMN "label";
  ALTER TABLE "home_page_blocks_how_it_works" DROP COLUMN "label";
  ALTER TABLE "home_page_blocks_offers" DROP COLUMN "label";
  ALTER TABLE "home_page_blocks_proof" DROP COLUMN "label";
  ALTER TABLE "home_page_blocks_who_we_are" DROP COLUMN "label";
  ALTER TABLE "home_page_blocks_faq" DROP COLUMN "label";
  ALTER TABLE "home_page_blocks_contact" DROP COLUMN "label";
  ALTER TABLE "_home_page_v_blocks_problem" DROP COLUMN "label";
  ALTER TABLE "_home_page_v_blocks_how_it_works" DROP COLUMN "label";
  ALTER TABLE "_home_page_v_blocks_offers" DROP COLUMN "label";
  ALTER TABLE "_home_page_v_blocks_proof" DROP COLUMN "label";
  ALTER TABLE "_home_page_v_blocks_who_we_are" DROP COLUMN "label";
  ALTER TABLE "_home_page_v_blocks_faq" DROP COLUMN "label";
  ALTER TABLE "_home_page_v_blocks_contact" DROP COLUMN "label";`)
}
