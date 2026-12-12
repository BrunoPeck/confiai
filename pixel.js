// Pixel da Meta. PageView ao abrir e ViewContent ao chegar à oferta, uma vez por visita.
// InitiateCheckout e Purchase são enviados pela Cakto: não repetir aqui.
// autoConfig desligado: nenhum clique, resposta do quiz ou campo de formulário vai para a Meta.
(() => {
  const C = window.CONFIAI || {}, feitos = {};
  let cliente = false;
  try { cliente = !!JSON.parse(localStorage.getItem("confiai.tok") || '""'); } catch (e) {}
  const ligado = !!C.pixel && !cliente && location.hash !== "#entrar";
  window.medir = (evento, dados) => {
    if (!ligado || feitos[evento]) return;
    feitos[evento] = 1;
    fbq("track", evento, dados);
  };
  if (!ligado) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq("set", "autoConfig", false, C.pixel);
  fbq("init", C.pixel);
  medir("PageView");
})();
window.verOferta = (pagina, nome = "ConfiAI - 10 consultas", valor = 27) => medir("ViewContent", { content_name: nome, content_category: pagina, value: valor, currency: "BRL" });
