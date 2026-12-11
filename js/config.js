// Supabase-Projekt für Konto und Sync. Der Publishable Key ist öffentlich und darf im Code stehen,
// geschützt wird alles über Row Level Security (siehe supabase/migrations).
// Leer = App läuft wie bisher nur lokal.
export const SUPABASE_URL = '';
export const SUPABASE_KEY = '';
// Google-Login zeigen (Provider muss in Supabase eingerichtet sein). Hinweis: In der installierten iPhone-App
// öffnet Google ein eigenes Fenster, der Code per E-Mail ist dort zuverlässiger.
export const AUTH_GOOGLE = false;
