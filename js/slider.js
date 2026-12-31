const select = (s) => document.querySelector(s);
const menu = select("#menu"),
  links = select("#links");
function toggle(open) {
  menu.setAttribute("aria-expanded", String(open));
  links.classList.toggle("open", open);
}
menu.onclick = () => toggle(!links.classList.contains("open"));
links.onclick = () => toggle(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && links.classList.contains("open")) {
    toggle(false);
    menu.focus();
  }
});
function carousel(name, items, image) {
  let current = 0;
  const controls = select(name);
  function move(step) {
    current = (current + step + items.length) % items.length;
    image.src = items[current].src;
    image.alt = items[current].alt;
    controls.querySelector("span").textContent =
      String(current + 1).padStart(2, "0") +
      " / " +
      String(items.length).padStart(2, "0");
  }
  controls.firstElementChild.onclick = () => move(-1);
  controls.lastElementChild.onclick = () => move(1);
  return {
    move,
    show(index) {
      move(index - current);
    },
  };
}
carousel(
  "#hero",
  ["portafolio/evento1", "portafolio/evento3", "portafolio/evento8"].map(
    (path) => ({ src: "img/" + path + ".jpg", alt: "" }),
  ),
  select("#cover"),
);
const modal = select("dialog"),
  gallery = carousel(
    "#viewer",
    [...document.querySelectorAll(".photo img")],
    select("dialog img"),
  );
document.querySelectorAll(".photo").forEach(
  (button, i) =>
    (button.onclick = () => {
      gallery.show(i);
      modal.showModal();
    }),
);
select("#close").onclick = () => modal.close();
modal.onkeydown = (e) => {
  if (e.key === "ArrowRight") gallery.move(1);
  if (e.key === "ArrowLeft") gallery.move(-1);
};
const form = select("form"),
  draft = select("#draft"),
  message = select("#draft textarea"),
  statusText = select("#draft p");
document.querySelectorAll("[data-service]").forEach(
  (a) =>
    (a.onclick = () => {
      form.elements.servicio.selectedIndex = Number(a.dataset.service);
      draft.hidden = true;
    }),
);
form.oninput = () => (draft.hidden = true);
form.onsubmit = (e) => {
  e.preventDefault();
  const data = new FormData(form);
  message.value =
    "Hola, soy " +
    data.get("nombre").trim() +
    ". Me interesa el servicio de " +
    data.get("servicio") +
    ".\n" +
    data.get("mensaje").trim() +
    "\nMi correo es " +
    data.get("correo");
  statusText.textContent = "";
  draft.hidden = false;
  message.focus();
};
select("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    statusText.textContent = "Mensaje copiado. Ya puedes compartirlo.";
  } catch {
    message.focus();
    message.select();
    statusText.textContent =
      "Texto seleccionado. Usa la opción Copiar de tu dispositivo.";
  }
};
