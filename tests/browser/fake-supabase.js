(function(){
  const remote = [];                 // rows shaped like public.price_observatory_quotes
  let session = null; const listeners = [];
  window.__remote = remote; window.__offline = false; window.__undeleteKey = null;
  const fail = () => ({ error: { message: "offline (simulated)" } });
  function rowsFor(userId, filters) {
    return remote.filter(r => r.user_id === userId && filters.every(f =>
      f.op === "eq" ? r[f.col] === f.val : (f.val == null ? r[f.col] == null : r[f.col] === f.val)));
  }
  function builder(table) {
    const b = { filters: [], mode: "select", payload: null };
    b.select = () => b; b.order = () => b;
    b.eq = (c, v) => { b.filters.push({ op: "eq", col: c, val: v }); return b; };
    b.is = (c, v) => { b.filters.push({ op: "is", col: c, val: v }); return b; };
    b.update = v => { b.mode = "update"; b.payload = v; return b; };
    b.upsert = rows => { b.mode = "upsert"; b.payload = rows; return b; };
    const run = async () => {
      if (window.__offline) return fail();
      const uid = session && session.user.id;
      if (b.mode === "select") {
        const data = rowsFor(uid, b.filters).map(r => ({ ...r }));
        return { data, error: null };
      }
      if (b.mode === "update") {
        for (const r of rowsFor(uid, b.filters)) {
          const old = r.deleted_at;
          const keep = old != null && !(b.payload.deleted_at === null && window.__undeleteKey === r.quote_key);
          Object.assign(r, b.payload);
          if (keep) r.deleted_at = old;
        }
        return { error: null };
      }
      if (b.mode === "upsert") {
        for (const row of b.payload) {
          const existing = remote.find(r => r.user_id === row.user_id && r.quote_key === row.quote_key);
          if (existing) {
            const old = existing.deleted_at;
            Object.assign(existing, row);
            if (old != null) existing.deleted_at = old; // trigger preserves tombstone
          } else remote.push({ ...row });
        }
        return { error: null };
      }
      return { error: null };
    };
    b.then = (ok, bad) => run().then(ok, bad);
    return b;
  }
  const oldDeleted = new Map();
  function remoteOldDeleted(r) { return oldDeleted.get(r) ?? r.deleted_at; }
  window.supabase = {
    createClient() {
      return {
        from: () => builder(),
        rpc(name, args) {
          if (window.__offline) return Promise.resolve(fail());
          if (name !== "restore_price_observatory_quote") return Promise.resolve({ error: { message: "unknown rpc" } });
          if (!session) return Promise.resolve({ error: { message: "Sign in is required" } });
          window.__undeleteKey = args.p_quote_key;
          for (const r of remote) if (r.user_id === session.user.id && r.quote_key === args.p_quote_key && r.deleted_at != null) r.deleted_at = null;
          window.__undeleteKey = null;
          return Promise.resolve({ error: null });
        },
        auth: {
          getSession: () => Promise.resolve({ data: { session }, error: null }),
          onAuthStateChange(cb) { listeners.push(cb); return { data: { subscription: {} } }; },
          signInWithOtp: () => Promise.resolve({ error: null }),
          signOut() { session = null; listeners.forEach(cb => cb("SIGNED_OUT", null)); return Promise.resolve({ error: null }); }
        }
      };
    }
  };
  window.__signIn = id => { session = { user: { id, email: id + "@test.local" } }; listeners.forEach(cb => cb("SIGNED_IN", session)); };
})();
