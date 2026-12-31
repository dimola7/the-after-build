import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "home_page_blocks_call_to_action" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"visible" boolean DEFAULT true,
  	"heading" varchar,
  	"intro" varchar,
  	"primary_button_text" varchar,
  	"primary_button_link" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_home_page_v_blocks_call_to_action" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"visible" boolean DEFAULT true,
  	"heading" varchar,
  	"intro" varchar,
  	"primary_button_text" varchar,
  	"primary_button_link" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "home_page_blocks_call_to_action" ADD CONSTRAINT "home_page_blocks_call_to_action_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_page_v_blocks_call_to_action" ADD CONSTRAINT "_home_page_v_blocks_call_to_action_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_page_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_page_blocks_call_to_action_order_idx" ON "home_page_blocks_call_to_action" USING btree ("_order");
  CREATE INDEX "home_page_blocks_call_to_action_parent_id_idx" ON "home_page_blocks_call_to_action" USING btree ("_parent_id");
  CREATE INDEX "home_page_blocks_call_to_action_path_idx" ON "home_page_blocks_call_to_action" USING btree ("_path");
  CREATE INDEX "_home_page_v_blocks_call_to_action_order_idx" ON "_home_page_v_blocks_call_to_action" USING btree ("_order");
  CREATE INDEX "_home_page_v_blocks_call_to_action_parent_id_idx" ON "_home_page_v_blocks_call_to_action" USING btree ("_parent_id");
  CREATE INDEX "_home_page_v_blocks_call_to_action_path_idx" ON "_home_page_v_blocks_call_to_action" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "home_page_blocks_call_to_action" CASCADE;
  DROP TABLE "_home_page_v_blocks_call_to_action" CASCADE;`)
}
