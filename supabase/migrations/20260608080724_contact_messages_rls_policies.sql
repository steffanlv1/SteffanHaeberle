/*
# Add RLS policies to contact_messages

1. Security
- Allow anon and authenticated users to INSERT contact messages (public contact form).
- No SELECT/UPDATE/DELETE for public — only service_role (used by the admin dashboard and edge function) can read messages.
*/

DROP POLICY IF EXISTS "anon_insert_contact" ON contact_messages;
CREATE POLICY "anon_insert_contact" ON contact_messages
FOR INSERT TO anon, authenticated
WITH CHECK (true);
