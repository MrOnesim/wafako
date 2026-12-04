import { db } from "@/db";
import { sql } from "drizzle-orm";

let setupPromise: Promise<void> | null = null;

/**
 * Creates the request tables on first use. This keeps the site functional in a
 * freshly provisioned database while `drizzle-kit push` remains the canonical
 * schema workflow.
 */
export function ensureRequestTables() {
  if (!setupPromise) {
    setupPromise = (async () => {
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS users (
          id serial PRIMARY KEY,
          name text NOT NULL,
          email text NOT NULL UNIQUE,
          phone text,
          password_hash text,
          image text,
          role text NOT NULL DEFAULT 'customer',
          created_at timestamptz NOT NULL DEFAULT now()
        )
      `);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS contact_messages (
          id serial PRIMARY KEY,
          name text NOT NULL,
          phone text NOT NULL,
          email text NOT NULL,
          subject text NOT NULL,
          message text NOT NULL,
          created_at timestamptz NOT NULL DEFAULT now()
        )
      `);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS rental_requests (
          id serial PRIMARY KEY,
          accessory_slug text NOT NULL,
          accessory_name text NOT NULL,
          quantity integer NOT NULL,
          event_date text NOT NULL,
          event_type text NOT NULL,
          customer_name text NOT NULL,
          phone text NOT NULL,
          notes text NOT NULL,
          user_id integer,
          created_at timestamptz NOT NULL DEFAULT now()
        )
      `);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS testimonials (
          id serial PRIMARY KEY,
          name text NOT NULL,
          neighborhood text NOT NULL,
          event_type text NOT NULL,
          rating integer NOT NULL,
          message text NOT NULL,
          approved boolean NOT NULL DEFAULT true,
          created_at timestamptz NOT NULL DEFAULT now()
        )
      `);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS order_requests (
          id serial PRIMARY KEY,
          item_type text NOT NULL,
          item_slug text NOT NULL,
          item_name text NOT NULL,
          price_label text NOT NULL,
          quantity integer NOT NULL,
          reception_mode text NOT NULL,
          delivery_address text NOT NULL,
          customer_name text NOT NULL,
          phone text NOT NULL,
          notes text NOT NULL,
          user_id integer,
          status text NOT NULL DEFAULT 'pending',
          total_amount text,
          payment_ref text,
          payment_method text,
          payment_status text,
          created_at timestamptz NOT NULL DEFAULT now()
        )
      `);
      // Migration douce : ajoute les colonnes si elles n'existent pas déjà
      await db.execute(sql`ALTER TABLE order_requests ADD COLUMN IF NOT EXISTS user_id integer`);
      await db.execute(sql`ALTER TABLE order_requests ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'pending'`);
      await db.execute(sql`ALTER TABLE order_requests ADD COLUMN IF NOT EXISTS total_amount text`);
      await db.execute(sql`ALTER TABLE order_requests ADD COLUMN IF NOT EXISTS payment_ref text`);
      await db.execute(sql`ALTER TABLE order_requests ADD COLUMN IF NOT EXISTS payment_method text`);
      await db.execute(sql`ALTER TABLE order_requests ADD COLUMN IF NOT EXISTS payment_status text`);
      await db.execute(sql`
        CREATE TABLE IF NOT EXISTS order_payment_proofs (
          payment_ref text PRIMARY KEY,
          file_name text NOT NULL,
          content_type text NOT NULL,
          data text NOT NULL,
          created_at timestamptz NOT NULL DEFAULT now()
        )
      `);
      await db.execute(sql`ALTER TABLE rental_requests ADD COLUMN IF NOT EXISTS user_id integer`);
    })().catch((error) => {
      setupPromise = null;
      throw error;
    });
  }

  return setupPromise;
}
