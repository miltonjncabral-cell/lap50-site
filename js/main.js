/* =========================================================
   LAP50 2027 — CONFIGURAÇÃO (editar só aqui)
   ========================================================= */
const LAP50 = {
  // Link da inscrição Sinctime 2027 (confirmado a 01/12/2026). Até 10/12 o botão
  // leva ao Instagram; a partir de 10/12 00:00 abre a Sinctime automaticamente.
  sinctimeUrl: "https://sinctime.com/evento/577",
  // UTM acrescentado automaticamente ao link da Sinctime
  utm: "utm_source=lap50.pt&utm_medium=site&utm_campaign=inscricoes2027",
  // Link do regulamento 2027 (PDF ou página). Vazio = "em breve".
  regulamentoUrl: "",
  // Abertura das inscrições (hora de Lisboa)
  abertura: "2026-12-10T00:00:00Z",
  instagram: "https://www.instagram.com/trail_lap50/"
};

/* Menu móvel */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false");
}));

/* Fotos: carregam se existirem em img/fotos/, senão fica o fundo provisório */
document.querySelectorAll("[data-photo]").forEach(el => {
  const src = el.dataset.photo, img = new Image();
  img.onload = () => { el.style.backgroundImage = `url("${src}")`; el.classList.add("is-loaded"); };
  img.src = src;
});

/* Contagem decrescente para a abertura das inscrições */
const open = new Date(LAP50.abertura).getTime();
const count = document.getElementById("count");
function tick() {
  const diff = open - Date.now();
  if (diff <= 0) {
    count.classList.add("is-open");
    count.querySelector(".count__lbl").innerHTML = "<strong>Inscrições abertas!</strong> A fase 1 (melhor preço) vai até 31 de dezembro.";
    return;
  }
  const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60;
  count.querySelector('[data-u="d"]').textContent = d;
  count.querySelector('[data-u="h"]').textContent = String(h).padStart(2, "0");
  count.querySelector('[data-u="m"]').textContent = String(m).padStart(2, "0");
  setTimeout(tick, 30000);
}
tick();

/* Botão Sinctime */
document.querySelectorAll(".js-sinctime").forEach(b => {
  if (LAP50.sinctimeUrl && Date.now() >= open) {
    b.href = LAP50.sinctimeUrl + (LAP50.sinctimeUrl.includes("?") ? "&" : "?") + LAP50.utm;
    b.target = "_blank"; b.rel = "noopener";
    document.querySelectorAll(".js-soon").forEach(s => s.remove());
    const dt = document.querySelector(".dock__txt span"); if (dt) dt.textContent = "Inscrições abertas!";
  } else {
    b.textContent = "Segue-nos para não perderes o dia 10";
    b.href = LAP50.instagram; b.target = "_blank"; b.rel = "noopener";
  }
});
document.querySelectorAll(".js-regulamento").forEach(b => {
  if (LAP50.regulamentoUrl) { b.href = LAP50.regulamentoUrl; b.textContent = "Ler o regulamento 2027"; b.target = "_blank"; }
  else b.setAttribute("aria-disabled", "true");
});

/* Esconde a barra fixa quando a secção de inscrições está visível */
const dock = document.getElementById("dock");
const insc = document.getElementById("inscricoes");
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => dock.classList.toggle("hide", e.isIntersecting), { threshold: .25 }).observe(insc);
}
