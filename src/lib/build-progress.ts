import { supabase } from './comments-client';

interface StepState { d?: 1; r?: string; t: number }
interface State { steps: Record<string, StepState>; keys: Record<string, string>; all?: boolean; t: number }

const empty = (): State => ({ steps: {}, keys: {}, t: 0 });

export function createStore(project: string) {
  const storageKey = `amralaa:build:${project}`;
  let state: State = load();
  let userId: string | null = null;
  let timer: number | undefined;
  const listeners = new Set<() => void>();

  function load(): State {
    try { return { ...empty(), ...JSON.parse(localStorage.getItem(storageKey) ?? '{}') }; } catch { return empty(); }
  }

  function emit() { listeners.forEach((fn) => fn()); }

  function persist() {
    state.t = Date.now();
    localStorage.setItem(storageKey, JSON.stringify(state));
    emit();
    if (!userId) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(push, 800);
  }

  async function push() {
    const sb = supabase();
    if (!sb || !userId) return;
    await sb.from('build_progress').upsert({ user_id: userId, project, data: state, updated_at: new Date().toISOString() });
  }

  function merge(remote: State) {
    const steps = { ...remote.steps };
    for (const [id, local] of Object.entries(state.steps)) {
      if (!steps[id] || local.t > steps[id].t) steps[id] = local;
    }
    const keys = Object.keys(state.keys).length && state.t >= (remote.t ?? 0) ? state.keys : { ...state.keys, ...remote.keys };
    state = { steps, keys, all: state.all ?? remote.all, t: Math.max(state.t, remote.t ?? 0) };
  }

  async function connect(onUser: (email: string | null) => void) {
    const sb = supabase();
    if (!sb) { onUser(null); return; }
    const sync = async () => {
      const { data } = await sb.auth.getSession();
      const user = data.session?.user ?? null;
      userId = user?.id ?? null;
      onUser(user ? (user.email ?? user.user_metadata?.full_name ?? '') : null);
      if (!userId) return;
      const { data: row } = await sb.from('build_progress').select('data').eq('user_id', userId).eq('project', project).maybeSingle();
      if (row?.data) merge(row.data as State);
      localStorage.setItem(storageKey, JSON.stringify(state));
      emit();
      await push();
    };
    sb.auth.onAuthStateChange((event) => { if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') sync(); });
    await sync();
  }

  return {
    get: () => state,
    step: (id: string) => state.steps[id],
    setDone(id: string, done: boolean) {
      const cur = state.steps[id] ?? { t: 0 };
      state.steps[id] = { ...cur, d: done ? 1 : undefined, t: Date.now() };
      persist();
    },
    setRef(id: string, ref: string) {
      const cur = state.steps[id] ?? { t: 0 };
      state.steps[id] = { ...cur, r: ref || undefined, t: Date.now() };
      persist();
    },
    setKey(original: string, value: string) {
      if (value && value !== original) state.keys[original] = value; else delete state.keys[original];
      persist();
    },
    resetKeys() { state.keys = {}; persist(); },
    setAll(all: boolean) { state.all = all; persist(); },
    clear() {
      const keys = state.keys;
      state = { ...empty(), keys };
      persist();
    },
    connect,
    subscribe(fn: () => void) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}

export type Store = ReturnType<typeof createStore>;

/** Replace the guide's keys with the learner's own keys inside the given roots. */
export function applyKeys(roots: Iterable<Element>, keys: Record<string, string>) {
  const originals = Object.keys(keys).sort((a, b) => b.length - a.length);
  const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = originals.length ? new RegExp(`(?<![A-Za-z0-9_])(${originals.map(escape).join('|')})(?![A-Za-z0-9_])`, 'g') : null;
  for (const root of roots) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      const text = node as Text & { __orig?: string };
      text.__orig ??= text.data;
      const next = pattern ? text.__orig.replace(pattern, (m) => keys[m] ?? m) : text.__orig;
      if (text.data !== next) text.data = next;
    }
  }
}
