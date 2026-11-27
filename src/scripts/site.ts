// ElitAvto homepage behaviour: mobile menu, VIN/part-number request (mailto), active nav item, bottom action bar.
// Everything is progressive: without JS the content, anchors, tel: and the mailto form still work.

const EMAIL = "info@elitavto.dp.ua";
const VIN_RE = /^[A-HJ-NPR-Z0-9]{17}$/;
const VIN_CHARS_RE = /^[A-HJ-NPR-Z0-9]+$/;

/* ---------- mobile menu ---------- */
function initMenu(): void {
  const btn = document.querySelector<HTMLButtonElement>(".hdr__menu");
  const menu = document.getElementById("site-menu");
  if (!btn || !menu) return;
  btn.hidden = false;
  const focusables = () =>
    Array.from(menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));

  const open = () => {
    menu.hidden = false;
    menu.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
    document.documentElement.style.overflow = "hidden";
    focusables()[0]?.focus();
  };
  const close = (restoreFocus = true) => {
    menu.hidden = true;
    menu.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    document.documentElement.style.overflow = "";
    if (restoreFocus) btn.focus();
  };

  btn.addEventListener("click", open);
  menu.querySelector("[data-menu-close]")?.addEventListener("click", () => close());
  menu.querySelectorAll("[data-menu-link]").forEach((a) =>
    a.addEventListener("click", () => close(false)),
  );
  menu.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { close(); return; }
    if (e.key !== "Tab") return;
    const f = focusables();
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
  });
  window.matchMedia("(min-width: 1200px)").addEventListener("change", (m) => {
    if (m.matches && !menu.hidden) close(false);
  });
}

/* ---------- VIN / part number → e-mail ---------- */
function classify(raw: string): { code: string; kind: "vin" | "part" | "empty"; hint: string; error: boolean } {
  const code = raw.toUpperCase().replace(/\s+/g, "");
  if (!code) return { code, kind: "empty", hint: "", error: false };
  if (VIN_RE.test(code)) return { code, kind: "vin", hint: "Схоже на VIN", error: false };
  const vinLike = VIN_CHARS_RE.test(code) && code.length >= 14 && code.length <= 20 && /\d/.test(code) && /[A-Z]/.test(code);
  if (vinLike) return { code, kind: "part", hint: `VIN має 17 символів, зараз ${code.length}`, error: false };
  return { code, kind: "part", hint: "Схоже на номер запчастини", error: false };
}

function initVin(): void {
  const form = document.querySelector<HTMLFormElement>("[data-vin-form]");
  if (!form) return;
  const input = form.querySelector<HTMLInputElement>("input");
  const hint = form.querySelector<HTMLElement>("#vin-hint");
  const after = form.querySelector<HTMLElement>("[data-vin-after]");
  if (!input || !hint) return;
  const defaultHint = hint.textContent ?? "";

  const setHint = (text: string, state: "" | "is-error" | "is-match") => {
    hint.textContent = text;
    hint.classList.remove("is-error", "is-match");
    if (state) hint.classList.add(state);
  };

  input.addEventListener("input", () => {
    const r = classify(input.value);
    input.classList.toggle("is-typed", r.kind !== "empty");
    if (input.getAttribute("aria-invalid") === "true" && r.kind !== "empty") input.removeAttribute("aria-invalid");
    if (r.kind === "empty") setHint(defaultHint, "");
    else setHint(r.hint, r.kind === "vin" ? "is-match" : "");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const r = classify(input.value);
    if (r.kind === "empty") {
      input.setAttribute("aria-invalid", "true");
      setHint("Введіть VIN (17 символів) або номер запчастини", "is-error");
      input.focus();
      return;
    }
    const isVin = r.kind === "vin";
    const subject = isVin ? `Запит за VIN ${r.code}` : `Запит за номером ${r.code}`;
    const body = [
      "Добрий день!",
      "",
      isVin ? `VIN: ${r.code}` : `Номер запчастини: ${r.code}`,
      "Марка й модель авто:",
      "Що потрібно:",
      "Телефон для звʼязку:",
    ].join("\r\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (after) after.hidden = false;
  });

  // "Запит за VIN" links focus the field after the scroll
  document.querySelectorAll<HTMLAnchorElement>('a[href="#pidbir"]').forEach((a) =>
    a.addEventListener("click", () => {
      window.setTimeout(() => input.focus({ preventScroll: true }), 450);
    }),
  );
}

/* ---------- active nav item ---------- */
function initActiveNav(): void {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-nav]"));
  if (!links.length || !("IntersectionObserver" in window)) return;
  const byId = new Map(links.map((a) => [a.hash.slice(1), a]));
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => { a.classList.remove("is-active"); a.removeAttribute("aria-current"); });
        const a = byId.get(e.target.id);
        if (a) { a.classList.add("is-active"); a.setAttribute("aria-current", "location"); }
      }
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}

/* ---------- bottom action bar (phones) ---------- */
function initBottomBar(): void {
  const bar = document.querySelector<HTMLElement>("[data-bottom-bar]");
  const anchor = document.querySelector<HTMLElement>("[data-hero-actions]");
  if (!bar || !anchor || !("IntersectionObserver" in window)) return;
  bar.classList.add("is-armed");
  const io = new IntersectionObserver(([e]) => {
    const show = !e.isIntersecting && e.boundingClientRect.top < 0;
    bar.classList.toggle("is-shown", show);
    bar.toggleAttribute("inert", !show);
  });
  bar.toggleAttribute("inert", true);
  io.observe(anchor);
}

initMenu();
initVin();
initActiveNav();
initBottomBar();
