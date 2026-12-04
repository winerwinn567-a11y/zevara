"use strict";

(function(root) {
  const TABLE = "price_observatory_quotes";
  const COLUMNS = [
    "vendor", "product", "plan", "comparison_group", "country", "currency",
    "amount", "billing_period", "seats", "pricing_basis", "observed_at",
    "source_url", "official_host", "evidence_status", "deleted_at"
  ];

  function toDatabaseRow(quote, userId) {
    if (!userId || typeof userId !== "string") throw new Error("A signed-in user is required for cloud storage.");
    const q = quote || {};
    return {
      user_id: userId,
      quote_key: String(q.id || ""),
      vendor: q.vendor,
      product: q.product,
      plan: q.plan,
      comparison_group: q.comparisonGroup,
      country: q.country,
      currency: q.currency,
      amount: q.amount,
      billing_period: q.billingPeriod,
      seats: q.seats,
      pricing_basis: q.pricingBasis,
      observed_at: q.observedAt,
      source_url: q.sourceUrl,
      official_host: q.officialHost || "",
      evidence_status: "user-recorded-unverified",
      deleted_at: null
    };
  }

  function fromDatabaseRow(row) {
    const r = row || {};
    return {
      id: r.quote_key,
      vendor: r.vendor,
      product: r.product,
      plan: r.plan,
      comparisonGroup: r.comparison_group,
      country: r.country,
      currency: r.currency,
      amount: Number(r.amount),
      billingPeriod: r.billing_period,
      seats: Number(r.seats),
      pricingBasis: r.pricing_basis,
      observedAt: r.observed_at,
      sourceUrl: r.source_url,
      officialHost: r.official_host || "",
      evidenceStatus: r.evidence_status,
      deletedAt: r.deleted_at || null,
      verified: false
    };
  }

  const RESTORE_RPC = "restore_price_observatory_quote";
  function quoteId(quote, normalizeQuote) {
    if (typeof quote === "string") {
      if (!quote || quote.length > 1200) throw new Error("A valid quote key is required.");
      return quote;
    }
    return normalizeQuote(quote).id;
  }

  function createAdapter(client, userId, normalizeQuote) {
    if (!client || typeof client.from !== "function") throw new Error("A valid Supabase client is required.");
    if (!userId || typeof userId !== "string") throw new Error("A signed-in user is required for cloud storage.");
    if (typeof normalizeQuote !== "function") throw new Error("A quote normalizer is required.");

    return {
      async list() {
        const { data, error } = await client.from(TABLE)
          .select(COLUMNS.join(",") + ",quote_key")
          .eq("user_id", userId)
          .order("observed_at", { ascending: true });
        if (error) throw error;
        return (data || []).map(row => ({ ...normalizeQuote(fromDatabaseRow(row)), deletedAt: row.deleted_at || null }));
      },
      async upsert(quotes) {
        if (!Array.isArray(quotes)) throw new Error("Cloud quotes must be an array.");
        if (!quotes.length) return;
        const rows = quotes.map(quote => toDatabaseRow(normalizeQuote(quote), userId));
        const { error } = await client.from(TABLE)
          .upsert(rows, { onConflict: "user_id,quote_key" });
        if (error) throw error;
      },
      // Deletion is a tombstone only. Clients have no DELETE grant on the table.
      async remove(quote) {
        const id = quoteId(quote, normalizeQuote);
        const { error } = await client.from(TABLE)
          .update({ deleted_at: new Date().toISOString() })
          .eq("user_id", userId)
          .eq("quote_key", id)
          .is("deleted_at", null);
        if (error) throw error;
      },
      // Undelete is allowed only through this RPC, and only for the signed-in owner.
      async restore(quote) {
        const id = quoteId(quote, normalizeQuote);
        const { error } = await client.rpc(RESTORE_RPC, { p_quote_key: id });
        if (error) throw error;
      }
    };
  }

  function reconcileQuotes(localQuotes, remoteQuotes, mergeQuotes) {
    if (!Array.isArray(localQuotes) || !Array.isArray(remoteQuotes) || typeof mergeQuotes !== "function") {
      throw new Error("Local quotes, remote quotes and a merge function are required.");
    }
    const deletedKeys = new Set(remoteQuotes.filter(quote => quote && quote.deletedAt).map(quote => quote.id));
    const local = localQuotes.filter(quote => !deletedKeys.has(quote.id));
    const activeRemote = remoteQuotes.filter(quote => quote && !quote.deletedAt);
    return mergeQuotes(local, activeRemote);
  }

  const api = { toDatabaseRow, fromDatabaseRow, createAdapter, reconcileQuotes, TABLE, RESTORE_RPC };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.BENITEZHPriceCloud = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
