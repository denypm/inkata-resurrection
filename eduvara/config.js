/* Isi dua nilai ini dari Supabase: Project Settings → API.
   "anon public key" memang aman ditaruh di halaman publik; keamanan data diatur oleh RLS di schema.sql.
   JANGAN pernah menaruh "service_role key" di file ini. */
window.SIAPTKA_CONFIG = {
  supabaseUrl: "https://uhcdxmsdcuygftopztzr.supabase.co",
  supabaseAnonKey: "sb_publishable_IRZEfdqcp3cb5AFXn13a8w_cMITPnuh"
};
