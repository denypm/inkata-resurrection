/* Isi dua nilai ini dari Supabase: Project Settings → API.
   "anon public key" memang aman ditaruh di halaman publik; keamanan data diatur oleh RLS di schema.sql.
   JANGAN pernah menaruh "service_role key" di file ini. */
window.SIAPTKA_CONFIG = {
  supabaseUrl: "https://uhcdxmsdcuygftopztzr.supabase.co",
  supabaseAnonKey: "sb_publishable_IRZEfdqcp3cb5AFXn13a8w_cMITPnuh",

  /* Gambar landing berlisensi (opsional). Taruh file gambar di folder yang sama, lalu isi namanya.
     Kosongkan ("") untuk memakai ilustrasi bawaan. */
  landingImage: "",            // contoh: "landing.jpg"
  landingFocus: "50% 60%",     // titik fokus saat dipotong di layar HP (horizontal vertikal)
  landingText: "dark",         // warna teks di atas gambar: "dark" atau "light"
  landingCredit: ""            // keterangan wajib dari lisensi, contoh: "Ilustrasi: Nama Seniman"
};
