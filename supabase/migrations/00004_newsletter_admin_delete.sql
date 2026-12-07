-- ---------------------------------------------------------------------
-- Admin dashboard actions run with the signed-in admin's JWT (RLS),
-- not the service-role key. newsletter_subscribers previously only had
-- a SELECT policy, so deleting a subscriber from the dashboard failed.
-- ---------------------------------------------------------------------

drop policy if exists "newsletter_admin_delete" on public.newsletter_subscribers;
create policy "newsletter_admin_delete" on public.newsletter_subscribers
  for delete to authenticated
  using (public.is_admin());
