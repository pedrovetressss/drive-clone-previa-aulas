// Prévia isolada do clone: backend mockado local, nada bate no servidor real.
const user = { id: 'clone-teste-user', is_anonymous: true, email: null };
const sess = { access_token: 'previa-local', refresh_token: 'previa-local', user };
const chain = {
  select: () => chain, eq: () => chain, order: () => chain, limit: () => Promise.resolve({ data: [], error: null }),
  single: () => Promise.resolve({ data: null, error: null }), maybeSingle: () => Promise.resolve({ data: null, error: null }),
  insert: () => Promise.resolve({ data: null, error: null }), update: () => chain, delete: () => chain,
  upsert: () => Promise.resolve({ data: null, error: null }), then: (f) => f({ data: [], error: null }),
};
export const sb = {
  auth: {
    getSession: async () => ({ data: { session: sess }, error: null }),
    onAuthStateChange: (cb) => { setTimeout(() => cb('SIGNED_IN', sess), 0); return { data: { subscription: { unsubscribe() {} } } }; },
    signInAnonymously: async () => ({ data: { session: sess, user }, error: null }),
    signInWithPassword: async () => ({ data: { session: sess, user }, error: null }),
    signUp: async () => ({ data: { session: sess, user }, error: null }),
    signOut: async () => ({ error: null }), updateUser: async () => ({ data: { user }, error: null }),
    resetPasswordForEmail: async () => ({ data: {}, error: null }),
  },
  from: (tabela) => {
    if (tabela !== 'profiles') return chain;
    const perfil = { plano: 'pro', nivel: 5, nome: 'Prévia' };
    const c = { select: () => c, eq: () => c, order: () => c,
      single: async () => ({ data: perfil, error: null }),
      maybeSingle: async () => ({ data: perfil, error: null }),
      then: (f) => f({ data: [perfil], error: null }) };
    return c;
  },
  rpc: async (nome) => ({ data: nome === 'salvar_quiz_v3' ? { ok: true } : nome === 'conteudo_fechado_v3' ? { permitido: true } : [], error: null }),
  functions: { invoke: async () => ({ data: null, error: null }) },
  channel: () => ({ on: function () { return this; }, subscribe: function () { return this; } }),
  removeChannel: async () => {},
};
