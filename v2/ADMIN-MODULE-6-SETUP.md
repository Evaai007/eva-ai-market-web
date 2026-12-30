# Module 6 isolated V2 setup
IMPORTANT: Apply these migrations only to a NEW isolated V2 Supabase project. Never apply to legacy production.
Admin access requires both the server-only ADMIN_EMAILS allowlist (verified Supabase Auth email) and the exact V2 Auth UUID in private.admin_members. Never use user_metadata or app_metadata for authorization.
Apply migrations in order:
1. supabase/migrations/20261230100000_admin_management.sql
2. supabase/migrations/20261230110000_customer_directory.sql
The first creates products, price versions, orders, deposits, reviews, admin membership and audit log with RLS. The second creates a minimal customer directory projection for new signups only; it does not backfill existing users. Customer directory exposes only account UUID, email and registration date to admins.
Admin workflows: create draft product, activate/archive product, create versioned prices, read orders, review deposit evidence/status (no chain verification or wallet credit), moderate reviews, read minimal customer directory. Financial transfers, payment processing, withdrawals and balance mutation are not implemented.
After migration: run Supabase security/performance advisors; add the verified V2 Auth UUID to private.admin_members manually; set ADMIN_EMAILS on V2 hosting; test anon, non-admin and admin access. No remote database has been modified by the GitHub commits.
