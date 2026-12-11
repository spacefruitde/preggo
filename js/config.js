// Supabase-Projekt für Konto und Sync. Der Publishable Key ist öffentlich und darf im Code stehen,
// geschützt wird alles über Row Level Security (siehe supabase/migrations).
// Leer = App läuft wie bisher nur lokal.
export const SUPABASE_URL = '';
export const SUPABASE_KEY = '';
// Google-Login zeigen (Provider muss in Supabase eingerichtet sein). Hinweis: In der installierten iPhone-App
// öffnet Google ein eigenes Fenster, der Code per E-Mail ist dort zuverlässiger.
export const AUTH_GOOGLE = false;
// Login per Code aus der E-Mail. Braucht eigenen Mailversand (SMTP, z. B. Resend) im Supabase-Projekt.
// Solange false: Konto mit E-Mail und Passwort, ohne Bestätigungsmail ("Confirm email" in Supabase ausschalten).
export const AUTH_EMAIL_CODE = false;
