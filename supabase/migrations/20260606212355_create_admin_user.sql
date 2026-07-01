
/*
# Create admin user for portfolio CMS

Creates the initial admin user using DO block to handle conflicts gracefully.
*/

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'admin@steffanhaeberle.com') THEN
    INSERT INTO auth.users (
      id,
      instance_id,
      email,
      encrypted_password,
      email_confirmed_at,
      created_at,
      updated_at,
      raw_app_meta_data,
      raw_user_meta_data,
      is_super_admin,
      role,
      aud
    )
    VALUES (
      gen_random_uuid(),
      '00000000-0000-0000-0000-000000000000',
      'admin@steffanhaeberle.com',
      crypt('SHAdmin2025!', gen_salt('bf')),
      now(),
      now(),
      now(),
      '{"provider": "email", "providers": ["email"]}',
      '{"name": "Steffan Haeberle"}',
      false,
      'authenticated',
      'authenticated'
    );
  END IF;
END $$;
