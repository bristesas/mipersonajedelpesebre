const $ = (id) => document.getElementById(id);

let persona = null;
let abriendo = false;
let elegido = "";

// El sorteo sale del mail: cada mail recibe siempre el mismo personaje,
// desde cualquier dispositivo, sin necesidad de una base de datos.
function sortear(email) {
  const claves = Object.keys(PERSONAJES);
  let h = 2166136261;
  for (const letra of "pesebre2026:" + email) h = Math.imul(h ^ letra.codePointAt(0), 16777619) >>> 0;
  return claves[(h >>> 7) % claves.length];
}

// Anota en el formulario de Google. No espera respuesta: Google no la deja leer.
function registrar(accion, personaje = "") {
  if (!CONFIG.url || !persona) return;
  const datos = new URLSearchParams({
    [CONFIG.campos.nombre]: persona.nombre,
    [CONFIG.campos.mail]: persona.email,
    [CONFIG.campos.personaje]: personaje,
    [CONFIG.campos.accion]: accion
  });
  fetch(CONFIG.url, { method: "POST", mode: "no-cors", keepalive: true, body: datos })
    .catch((err) => console.error("No se pudo registrar", err));
}

$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  persona = {
    email: $("email").value.trim().toLowerCase(),
    nombre: $("nombre").value.trim()
  };
  if (!persona.nombre) return $("nombre").focus();
  $("ingreso").hidden = true;
  $("establo").hidden = false;
  $("menu").hidden = false;
  registrar("Ingresó");
});

$("puerta").addEventListener("click", () => {
  if (abriendo) return;
  abriendo = true;
  const clave = sortear(persona.email);
  const p = PERSONAJES[clave];
  $("icono").src = "assets/" + clave + ".png";
  $("descargar").href = "assets/" + clave + ".pdf";
  $("descargar").download = "Mi personaje - " + p.nombre + ".pdf";
  $("quien").textContent = p.nombre;
  $("puerta").classList.add("abierta");
  $("puerta").setAttribute("aria-label", "Te tocó " + p.nombre);
  $("pista").textContent = persona.nombre + ", te tocó…";
  elegido = p.nombre;
  registrar("Abrió la puerta", elegido);
  mostrar(p);
});

$("descargar").addEventListener("click", () => registrar("Descargó su meditación", elegido));
$("todos").addEventListener("click", () => registrar("Descargó todos", elegido));
$("imprimir").addEventListener("click", () => registrar("Imprimió todos", elegido));

function mostrar(p) {
  $("titulo").textContent = p.nombre;
  $("texto").replaceChildren(...p.parrafos.map((texto) => {
    const parrafo = document.createElement("p");
    texto.split("**").forEach((trozo, i) => {
      const nodo = i % 2 ? document.createElement("strong") : document.createTextNode("");
      nodo.textContent = trozo;
      parrafo.append(nodo);
    });
    return parrafo;
  }));
  setTimeout(() => {
    $("meditacion").hidden = false;
    $("meditacion").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 2200);
}
