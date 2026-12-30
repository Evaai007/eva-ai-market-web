# Module 6 isolated V2 setup
IMPORTANT: This migration is for a NEW, isolated V2 Supabase project only. Never apply it to the legacy production project.
Admin access requires two independent checks:
1. Server-side ADMIN_EMAILS allowlist containing the verified Auth email.
2. Exact V2 Auth UUID manually inserted into private.admin_members.
Never use user_metadata or app_metadata for authorization. Keep ADMIN_EMAILS server-only.
Migration file: supabase/migrations/20261230100000_admin_management.sql
It creates products, product price versions, orders, deposits, reviews, private admin membership and audit log. RLS is enabled on every public table. Orders are read-only in this module. Deposit review changes only review status; no payment execution, wallet credit, withdrawal or financial transaction exists.
After creating the separate V2 project, apply migration there, run Supabase security/performance advisors, bootstrap the verified V2 Auth UUID, then test anon/non-admin/admin access. No remote database was changed during this commit.
