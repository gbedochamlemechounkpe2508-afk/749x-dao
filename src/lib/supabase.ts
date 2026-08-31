import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

/**
 * Client Supabase — pas encore utilisé par la Phase 1 (catalogue statique
 * de démonstration), mais préparé ici pour la Phase 2 (comptes utilisateurs
 * et soumission de vidéos, voir docs/PLAN.md).
 *
 * Renseigner EXPO_PUBLIC_SUPABASE_URL et EXPO_PUBLIC_SUPABASE_ANON_KEY dans
 * un fichier .env local (voir .env.example) — jamais commité, conformément
 * à la règle non négociable de docs/SECURITY.md ("aucun secret ... en clair
 * dans le code ou committé").
 */
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // Volontairement un avertissement plutôt qu'une exception : la Phase 1
  // n'a pas besoin de Supabase pour fonctionner.
  console.warn(
    '[Supabase] EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY manquantes. ' +
      'Copiez .env.example vers .env et renseignez vos clés Supabase avant la Phase 2.'
  );
}

export const supabase = createClient(supabaseUrl ?? '', supabaseAnonKey ?? '', {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
