# Connect Vita to Supabase

1. Create a project at [Supabase](https://supabase.com/).
2. In **SQL Editor**, run `schema.sql`.
3. In **Project Settings → API**, copy the **Project URL** and the **anon/public** key.
4. Put both values in `../js/supabase-config.js`.
5. Deploy the website on a web host. The browser will then send completed orders, contact messages, and saved game scores to Supabase.

Never paste a `service_role` key into a browser file. It has full database access.

For a public production site, replace the public insert policies with Supabase Edge Functions protected by CAPTCHA or rate limiting.
