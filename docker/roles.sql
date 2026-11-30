-- =====================================================================
--  Service role passwords — mirrors the official supabase/supabase
--  docker/volumes/db/roles.sql. Sets each Supabase service role password
--  from $POSTGRES_PASSWORD at first database initialization.
--  NOTE: keep these as plain top-level ALTER statements — psql variable
--  substitution does not work inside PL/pgSQL dollar-quoted bodies.
-- =====================================================================
\set pgpass `echo "$POSTGRES_PASSWORD"`

ALTER USER authenticator WITH PASSWORD :'pgpass';
ALTER USER pgbouncer WITH PASSWORD :'pgpass';
ALTER USER supabase_auth_admin WITH PASSWORD :'pgpass';
ALTER USER supabase_storage_admin WITH PASSWORD :'pgpass';
ALTER USER supabase_replication_admin WITH PASSWORD :'pgpass';
