/* DiscyGaming Expo - JavaScript puro (sin librerías) */

/* ===== 1. Menú hamburguesa (funciona en ambas páginas) ===== */
var menuBoton = document.getElementById("menu-boton");
var menuPrincipal = document.getElementById("menu-principal");

function abrirMenu() {
  menuPrincipal.classList.add("abierto");
  menuBoton.setAttribute("aria-expanded", "true");
  menuBoton.setAttribute("aria-label", "Cerrar menú");
}

function cerrarMenu() {
  menuPrincipal.classList.remove("abierto");
  menuBoton.setAttribute("aria-expanded", "false");
  menuBoton.setAttribute("aria-label", "Abrir menú");
}

if (menuBoton && menuPrincipal) {
  menuBoton.addEventListener("click", function () {
    if (menuPrincipal.classList.contains("abierto")) {
      cerrarMenu();
    } else {
      abrirMenu();
    }
  });

  /* Se cierra al elegir un enlace del menú */
  var enlacesMenu = menuPrincipal.querySelectorAll("a");
  for (var i = 0; i < enlacesMenu.length; i++) {
    enlacesMenu[i].addEventListener("click", cerrarMenu);
  }

  /* Se cierra con la tecla Escape */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      cerrarMenu();
    }
  });

  /* Al pasar a pantalla grande el menú se reinicia */
  window.addEventListener("resize", function () {
    if (window.innerWidth > 992) {
      cerrarMenu();
    }
  });
}

/* ===== 2. Botón "volver arriba" ===== */
var botonSubir = document.getElementById("boton-subir");

if (botonSubir) {
  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 400) {
      botonSubir.classList.add("visible");
    } else {
      botonSubir.classList.remove("visible");
    }
  });

  botonSubir.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ===== 3. Botones "Elegir" de la tabla: seleccionan la actividad en el formulario ===== */
var selectActividad = document.getElementById("actividad");
var botonesFila = document.querySelectorAll(".btn-fila");

for (var j = 0; j < botonesFila.length; j++) {
  botonesFila[j].addEventListener("click", function () {
    selectActividad.value = this.getAttribute("data-actividad");
    document.getElementById("inscripcion").scrollIntoView({ behavior: "smooth" });
    selectActividad.focus({ preventScroll: true });
  });
}

/* ===== 4. Formulario: la validación la hace HTML5; aquí solo se confirma la simulación ===== */
var formulario = document.getElementById("form-inscripcion");
var mensaje = document.getElementById("mensaje-confirmacion");

if (formulario) {
  /* El evento submit solo se dispara si el navegador validó todos los campos */
  formulario.addEventListener("submit", function (e) {
    e.preventDefault();
    var nombre = document.getElementById("nombre").value.trim();
    var actividad = selectActividad.options[selectActividad.selectedIndex].text;
    mensaje.textContent = "¡Listo, " + nombre + "! Tu inscripción a «" + actividad + "» fue registrada (simulación).";
    mensaje.classList.add("visible");
    formulario.reset();
  });

  /* Al empezar a corregir, se oculta el mensaje anterior */
  formulario.addEventListener("input", function () {
    mensaje.classList.remove("visible");
  });
}

/* ===== 5. Botones de filtro del catálogo de discos ===== */
var botonesFiltro = document.querySelectorAll(".filtro");
var discos = document.querySelectorAll(".disco");

function filtrarDiscos(plataforma) {
  for (var k = 0; k < discos.length; k++) {
    var coincide = plataforma === "todos" || discos[k].getAttribute("data-plataforma").indexOf(plataforma) !== -1;
    discos[k].hidden = !coincide;
  }
}

for (var m = 0; m < botonesFiltro.length; m++) {
  botonesFiltro[m].addEventListener("click", function () {
    for (var n = 0; n < botonesFiltro.length; n++) {
      botonesFiltro[n].setAttribute("aria-pressed", "false");
    }
    this.setAttribute("aria-pressed", "true");
    filtrarDiscos(this.getAttribute("data-filtro"));
  });
}
