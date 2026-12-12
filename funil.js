// Peças comuns dos funis: logo, oferta e ida ao checkout com a origem da venda.
// oferta "entrada" usa o checkout de 3 consultas (R$ 9,90); sem ela, o de 10 consultas.
window.Funil = (nome, oferta) => {
  const C = window.CONFIAI || {};
  const link = (oferta === "entrada" && C.checkoutEntrada) || C.checkout;
  const aberto = () => !!(C.vendas && link);
  return {
    aberto,
    logo: '<span class="logo"><svg viewBox="0 0 36 43" aria-hidden="true"><path d="M18 1.5c4 3 9 4.5 15 5v13c0 8.5-5.5 14-13 17.5L15.5 42l.8-5C8.5 33.5 3 28 3 19.5v-13c6-.5 11-2 15-5z" fill="#fff"/><path d="m10.5 19.5 5.5 5.5 10-11" fill="none" stroke="#19c9b8" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Confi.AI</span>',
    sem: (c) => `<span class="sem ${c}" aria-hidden="true"><i></i><i></i><i></i></span>`,
    rodape: C.rodape || "",
    comprar() {
      if (!aberto()) return false;
      const u = new URL(link);
      new URLSearchParams(location.search).forEach((v, k) => { if (/^(utm_|fbclid|sck)/.test(k)) u.searchParams.set(k, v); });
      if (!u.searchParams.has("sck")) u.searchParams.set("sck", "funil-" + nome);
      location.href = u;
      return true;
    },
  };
};
