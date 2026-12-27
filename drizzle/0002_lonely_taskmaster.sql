ALTER TABLE "need" ADD COLUMN "priority" text DEFAULT 'MEDIUM' NOT NULL;--> statement-breakpoint
ALTER TABLE "need" ADD COLUMN "price_in_grosze" integer;--> statement-breakpoint
ALTER TABLE "need" ADD COLUMN "deadline" date;