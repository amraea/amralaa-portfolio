import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.PUBLIC_SUPABASE_URL as string | undefined;
const key = import.meta.env.PUBLIC_SUPABASE_ANON_KEY as string | undefined;

let client: SupabaseClient | null = null;

const RETURN_KEY = 'amr.auth.return';

/**
 * Where Supabase sends people back after an email link or Google sign-in.
 * Always the bare callback page: Supabase appends the session as "#access_token=...",
 * so a return address that already has a "#fragment" breaks the sign-in.
 * The page to come back to is kept in localStorage and read by /auth/callback/.
 */
export function authRedirect(returnHash = ''): string {
  try { localStorage.setItem(RETURN_KEY, `${location.pathname}${location.search}${returnHash}`); } catch { /* private mode */ }
  return `${location.origin}/auth/callback/`;
}

/** The page saved by authRedirect, limited to this site. */
export function takeAuthReturn(): string {
  let path = '/';
  try { path = localStorage.getItem(RETURN_KEY) || '/'; localStorage.removeItem(RETURN_KEY); } catch { /* ignore */ }
  return path.startsWith('/') && !path.startsWith('//') ? path : '/';
}

/** Browser Supabase client, or null when the site was built without the keys. */
export function supabase(): SupabaseClient | null {
  if (!url || !key) return null;
  client ??= createClient(url, key, { auth: { persistSession: true, detectSessionInUrl: true, flowType: 'implicit' } });
  return client;
}

export interface CommentRow {
  id: number;
  page: string;
  body: string;
  status: 'pending' | 'published' | 'hidden';
  created_at: string;
  user_id: string;
  /** Set once supabase/migrations/002 has run; missing on older databases. */
  parent_id?: number | null;
  by_admin?: boolean;
  profiles: { display_name: string; avatar_url: string | null } | null;
}

export const commentSelect = 'id, page, body, status, created_at, user_id, parent_id, by_admin, profiles(display_name, avatar_url)';
/** Columns that exist before migration 002, used as a fallback so comments keep working. */
export const commentSelectBasic = 'id, page, body, status, created_at, user_id, profiles(display_name, avatar_url)';

/** Runs a comments query with the full column list, falling back to the basic one on an older database. */
export async function selectComments<T>(run: (columns: string) => PromiseLike<{ data: T[] | null; error: unknown }>) {
  const full = await run(commentSelect);
  if (!full.error) return { rows: full.data ?? [], replies: true };
  const basic = await run(commentSelectBasic);
  return { rows: basic.error ? null : basic.data ?? [], replies: false };
}

export async function isAdmin(sb: SupabaseClient): Promise<boolean> {
  const { data, error } = await sb.rpc('is_admin');
  return !error && data === true;
}

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, text?: string) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
  if (text !== undefined) node.textContent = text;
  return node;
}

export function formatWhen(iso: string, lang: string) {
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));
}
