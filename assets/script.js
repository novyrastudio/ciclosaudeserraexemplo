document.documentElement.classList.add("js");

// carrossel de temas (conteúdo duplicado para o laço contínuo)
document.querySelectorAll(".row").forEach(row => {
  const items = row.dataset.items.split("|");
  const set = dup => items.map((t, i) => `<span class="${dup}">${t}</span>` + (i === 2 ? "<i></i>" : "")).join("");
  row.innerHTML = set("") + set("dup");
});

const btn = document.querySelector(".menu-btn"), menu = document.getElementById("menu");
const setMenu = open => { menu.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
btn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

const float = document.querySelector(".wa-float"), dock = document.querySelector(".dock");
const photo = document.querySelector(".hero-photo");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const links = [...menu.querySelectorAll("a")];
const onScroll = () => {
  document.body.classList.toggle("scrolled", scrollY > 20);
  float.classList.toggle("off", scrollY < 500);
  dock.classList.toggle("off", scrollY < 420);
  const max = document.documentElement.scrollHeight - innerHeight;
  document.documentElement.style.setProperty("--p", max > 0 ? scrollY / max : 0);
  if (!calm) photo.style.setProperty("--par", Math.max(-18, Math.min(18, photo.getBoundingClientRect().top * -.05)) + "px");
  let current;
  links.forEach(a => { if (document.querySelector(a.hash).getBoundingClientRect().top < innerHeight * .4) current = a; });
  links.forEach(a => a.classList.toggle("active", a === current));
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// entrada em cascata dentro de cada grupo
document.querySelectorAll(".specs, .bento").forEach(g =>
  [...g.children].forEach((el, i) => el.style.setProperty("--d", i * 110 + "ms")));
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  io.unobserve(e.target);
  setTimeout(() => e.target.classList.add("done"), 1300);
}), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// horário de atendimento, sempre no fuso de Serra-ES
const updateStatus = (now = new Date()) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now).map(x => [x.type, x.value]));
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
  const min = +p.hour * 60 + +p.minute;
  const open = day >= 1 && day <= 5 && min >= 480 && min < (day === 5 ? 1080 : 1110);
  document.querySelectorAll("[data-status]").forEach(el => {
    el.hidden = false;
    el.classList.toggle("open", open);
    el.textContent = open ? "Agora estamos no horário de atendimento" : "Fora do horário agora. Deixe sua mensagem no WhatsApp";
  });
  document.querySelectorAll("[data-days]").forEach(el => el.classList.toggle("today", el.dataset.days.includes(day)));
};
updateStatus();
setInterval(updateStatus, 60000);

const copy = document.querySelector(".copy");
copy.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(copy.dataset.copy); copy.textContent = "Endereço copiado"; }
  catch { copy.textContent = "Selecione o endereço para copiar"; }
  setTimeout(() => copy.textContent = "Copiar endereço", 2500);
});
