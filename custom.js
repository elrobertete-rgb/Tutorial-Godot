document.addEventListener("DOMContentLoaded", function () {
  collapseInactiveChapters();
  makePartsCollapsible();
  enableImageZoom();
});

function collapseInactiveChapters() {
  const sidebar = document.querySelector(".sidebar");
  if (!sidebar) return;

  const activeLink = sidebar.querySelector("a.active");
  const topLevelItems = sidebar.querySelectorAll("ol.chapter > li.chapter-item");

  topLevelItems.forEach(function (item) {
    const subList = item.querySelector(":scope > ol");
    if (!subList) return;

    const containsActivePage = activeLink && item.contains(activeLink);

    if (containsActivePage) {
      item.classList.remove("custom-collapsed");
    } else {
      item.classList.add("custom-collapsed");
    }
  });
}

function makePartsCollapsible() {
  const sidebar = document.querySelector(".sidebar");
  if (!sidebar) return;

  const parts = sidebar.querySelectorAll("ol.chapter > li.part-title");
  const activeLink = sidebar.querySelector("a.active");

  parts.forEach(function (part, index) {
    part.classList.add("part-collapsible");
    const key = "part-collapsed-v2-" + index;

    const items = [];
    let sibling = part.nextElementSibling;
    while (sibling && !sibling.classList.contains("part-title")) {
      items.push(sibling);
      sibling = sibling.nextElementSibling;
    }

    const containsActivePage =
      activeLink && items.some((item) => item.contains(activeLink));

    function setCollapsed(collapsed) {
      part.classList.toggle("part-collapsed", collapsed);
      items.forEach((item) => item.classList.toggle("part-hidden", collapsed));
      try {
        localStorage.setItem(key, collapsed ? "1" : "0");
      } catch (e) {}
    }

    let stored = null;
    try {
      stored = localStorage.getItem(key);
    } catch (e) {}
    // Por defecto contraídas; si el usuario ya eligió, se respeta su preferencia.
    let collapsed = stored === null ? true : stored === "1";
    // La parte que contiene la página actual siempre arranca expandida.
    if (containsActivePage) collapsed = false;
    setCollapsed(collapsed);

    part.addEventListener("click", function () {
      setCollapsed(!part.classList.contains("part-collapsed"));
    });
  });
}

function enableImageZoom() {
  const content = document.querySelector(".content");
  if (!content) return;

  const modal = document.createElement("div");
  modal.classList.add("image-modal");

  const modalImage = document.createElement("img");
  modal.appendChild(modalImage);

  document.body.appendChild(modal);

  const images = content.querySelectorAll("img");

  images.forEach(function (image) {
    image.addEventListener("click", function () {
      modalImage.src = image.src;
      modalImage.alt = image.alt;
      modal.style.display = "flex";
    });
  });

  modal.addEventListener("click", function () {
    modal.style.display = "none";
    modalImage.src = "";
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      modal.style.display = "none";
      modalImage.src = "";
    }
  });
}

// El buscador de mdBook compara letra por letra: "camara" no encuentra "cámara".
// Se ejecuta ya (no en DOMContentLoaded) porque tiene que estar listo antes de
// que el buscador cargue el índice, que se pide recién al abrir la búsqueda.
ignorarTildesEnBusqueda();

function ignorarTildesEnBusqueda() {
  if (typeof elasticlunr === "undefined") return;

  function sinTildes(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  // 1. Índice: les quita las tildes a las palabras guardadas y junta las que quedan iguales.
  const cargarIndice = elasticlunr.Index.load;
  elasticlunr.Index.load = function (serializado) {
    Object.keys(serializado.index).forEach(function (campo) {
      const palabras = {};
      juntarPalabras(serializado.index[campo].root, "", palabras);
      serializado.index[campo].root = armarArbol(palabras);
    });
    return cargarIndice.call(this, serializado);
  };

  function juntarPalabras(nodo, palabra, palabras) {
    if (nodo.docs && Object.keys(nodo.docs).length > 0) {
      const clave = sinTildes(palabra);
      const docs = palabras[clave] || (palabras[clave] = {});
      Object.keys(nodo.docs).forEach(function (ref) {
        const tf = nodo.docs[ref].tf;
        const previo = docs[ref] ? docs[ref].tf : 0;
        // tf es la raíz de la cantidad de apariciones: se suman los cuadrados.
        docs[ref] = { tf: Math.sqrt(previo * previo + tf * tf) };
      });
    }
    Object.keys(nodo).forEach(function (letra) {
      if (letra !== "docs" && letra !== "df") {
        juntarPalabras(nodo[letra], palabra + letra, palabras);
      }
    });
  }

  function armarArbol(palabras) {
    const raiz = { docs: {}, df: 0 };
    Object.keys(palabras).forEach(function (palabra) {
      let nodo = raiz;
      for (const letra of palabra) {
        nodo = nodo[letra] || (nodo[letra] = { docs: {}, df: 0 });
      }
      nodo.docs = palabras[palabra];
      nodo.df = Object.keys(nodo.docs).length;
    });
    return raiz;
  }

  // 2. Búsqueda: les quita las tildes a las palabras que escribe el usuario.
  const tokenizar = elasticlunr.tokenizer;
  const tokenizarSinTildes = function () {
    return tokenizar.apply(this, arguments).map(sinTildes);
  };
  // El tokenizer original lee su separador de estas propiedades.
  Object.keys(tokenizar).forEach(function (propiedad) {
    tokenizarSinTildes[propiedad] = tokenizar[propiedad];
  });
  elasticlunr.tokenizer = tokenizarSinTildes;

  // 3. Resaltado: el fragmento de cada resultado compara las palabras con el stemmer.
  const stemmer = elasticlunr.stemmer;
  elasticlunr.stemmer = function (palabra) {
    return stemmer(sinTildes(palabra));
  };
}