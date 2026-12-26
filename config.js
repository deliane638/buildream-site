// config.js
const PROJECT_ID = 'bafkhircresjphvwdark';
const SUPABASE_URL = 'https://' + PROJECT_ID + '.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_LAY3ApHgmtYVa-JaNQWXdg_LVgUXJzp';
const STORAGE_BUCKET = 'BUILDREAM-MEDIA';

// Initialisation du client Supabase
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Utilitaire : Formater les prix en FCFA
function formatFCFA(amount) {
    return new Intl.NumberFormat('fr-FR').format(amount || 0) + ' FCFA';
}
