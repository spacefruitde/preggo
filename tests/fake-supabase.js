// Fake supabase-js im Browser: leitet alles an window.__sb (Node) weiter
const call = (op, p) => window.__sb(op, JSON.stringify(p)).then(r => JSON.parse(r));
const listeners = [];
window.__rt = (table, row) => listeners.filter(l => l.table === table).forEach(l => l.cb({ new: row }));
const blobToData = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); });
class Q {
  constructor(table) { this.d = { table, op: 'select', filters: [] }; }
  select(cols, opts) { if (this.d.op === 'select') this.d.cols = cols; this.d.opts = opts; return this; }
  eq(k, v) { this.d.filters.push([k, v]); return this; }
  delete() { this.d.op = 'delete'; return this; }
  update(v) { this.d.op = 'update'; this.d.values = v; return this; }
  upsert(v) { this.d.op = 'upsert'; this.d.values = v; return this; }
  single() { this.d.single = 'single'; return this; }
  maybeSingle() { this.d.single = 'maybe'; return this; }
  then(res, rej) { return call('query', this.d).then(res, rej); }
}
export function createClient() {
  return {
    auth: {
      getSession: async () => ({ data: { session: await call('getSession', {}) } }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
      signUp: p => call('signUp', p), signInWithPassword: p => call('signIn', p),
      signOut: () => call('signOut', {}), updateUser: p => call('updateUser', p),
      signInWithOtp: async () => ({ error: { message: 'not authorized' } }), verifyOtp: async () => ({ error: { message: 'otp' } }),
      signInWithOAuth: async () => ({ error: { message: 'no' } })
    },
    from: t => new Q(t),
    rpc: (name, args) => call('rpc', { name, args }),
    storage: { from: () => ({
      upload: async (path, blob) => call('upload', { path, data: await blobToData(blob) }),
      download: async path => { const r = await call('download', { path }); if (r.error) return r; return { data: await (await fetch(r.data)).blob() }; },
      remove: paths => call('remove', { paths })
    }) },
    channel: () => { const ch = { on: (_, f, cb) => { listeners.push({ table: f.table, cb }); return ch; }, subscribe: () => ch, unsubscribe: () => { listeners.length = 0; } }; return ch; }
  };
}
