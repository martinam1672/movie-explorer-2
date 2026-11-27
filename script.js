
// ========================================
// CONFIGURACIÓN
// ========================================

const API_KEY = "3d10c591ca2d888c2733d695a32c5dda";
const URL_BASE = "https://api.themoviedb.org/3";
const IMAGEN_BASE = "https://image.tmdb.org/t/p/w500";
const IMAGEN_GRANDE = "https://image.tmdb.org/t/p/original";
const API_BACKEND = "https://movie-explorer-2-sryz.onrender.com/api";

// ========================================
// ELEMENTOS DEL HTML
// ========================================

const $ = id => document.getElementById(id);

const contenedorPeliculas = $("peliculas");
const inputBusqueda = $("input-busqueda");
const botonBuscar = $("boton-buscar");
const filtroGenero = $("filtro-genero");
const filtroEpoca = $("filtro-epoca");
const filtroOrden = $("filtro-orden");
const botonLimpiarFiltros = $("boton-limpiar-filtros");
const paginaAnterior = $("pagina-anterior");
const paginaSiguiente = $("pagina-siguiente");
const numeroPagina = $("numero-pagina");

const detallePelicula = $("detalle-pelicula");
const cerrarDetalle = $("cerrar-detalle");
const detallePoster = $("detalle-poster");
const detalleTitulo = $("detalle-titulo");
const detalleValoracion = $("detalle-valoracion");
const detalleDatos = $("detalle-datos");
const detalleSinopsis = $("detalle-sinopsis");
const detalleFavorito = $("detalle-favorito");
const estrellas = $("estrellas");

const heroTitulo = $("hero-titulo");
const heroDescripcion = $("hero-descripcion");
const heroAnio = $("hero-anio");
const heroValoracion = $("hero-valoracion");
const heroBoton = $("hero-boton");

const botonPerfil = $("boton-perfil");
const panelPerfil = $("panel-perfil");
const fondoPerfil = $("fondo-perfil");
const cerrarPerfil = $("cerrar-perfil");
const verFavoritos = $("ver-favoritos");
const verListas = $("ver-listas");
const crearLista = $("crear-lista");
const verRecientes = $("ver-recientes");
const tituloPerfilContenido = $("titulo-perfil-contenido");
const contenidoPerfil = $("contenido-perfil");

const vistaExplorar = $("vista-explorar");
const vistaListasPublicas = $("vista-listas-publicas");
const botonVerExplorar = $("ver-explorar");
const botonVerListasPublicas = $("ver-listas-publicas");
const catalogoListasPublicas = $("catalogo-listas-publicas");

const modalCrearLista = $("modal-crear-lista");
const formularioCrearLista = $("formulario-crear-lista");
const nombreNuevaLista = $("nombre-nueva-lista");
const privacidadNuevaLista = $("privacidad-nueva-lista");
const cerrarModalLista = $("cerrar-modal-lista");
const cancelarCrearLista = $("cancelar-crear-lista");

const pantallaAcceso = $("pantalla-acceso");
const formularioAcceso = $("formulario-acceso");
const tituloAcceso = $("titulo-acceso");
const subtituloAcceso = $("subtitulo-acceso");
const campoNombre = $("campo-nombre");
const inputNombre = $("acceso-nombre");
const inputEmail = $("acceso-email");
const inputPassword = $("acceso-password");
const botonAcceso = $("boton-acceso");
const cambiarAcceso = $("cambiar-acceso");
const continuarSinCuenta = $("continuar-sin-cuenta");
const mensajeAcceso = $("mensaje-acceso");

const botonCerrarSesion = $("cerrar-sesion");

// ========================================
// VARIABLES
// ========================================

let paginaActual = 1;
let peliculaSeleccionada = null;
let peliculaHero = null;
let peliculasConocidas = [];
let modoBusqueda = false;
let listasUsuario = [];
let modoAcceso = "login";
let peliculaPendienteLista = null;
let listaEditandoId = null;

// ========================================
// GÉNEROS
// ========================================

const generos = {
    28: "Acción",
    12: "Aventura",
    16: "Animación",
    35: "Comedia",
    80: "Crimen",
    99: "Documental",
    18: "Drama",
    10751: "Familia",
    14: "Fantasía",
    27: "Terror",
    9648: "Misterio",
    10749: "Romance",
    878: "Ciencia ficción",
    53: "Suspenso",
    36: "Historia",
    10402: "Música",
    10770: "Película de TV",
    10752: "Bélica",
    37: "Western"
};

// ========================================
// LOCALSTORAGE
// ========================================

function leerLocal(clave, valorInicial) {
    try {
        const datos = localStorage.getItem(clave);
        return datos ? JSON.parse(datos) : valorInicial;
    } catch (error) {
        console.error(error);
        return valorInicial;
    }
}

function guardarLocal(clave, datos) {
    localStorage.setItem(clave, JSON.stringify(datos));
}

function obtenerFavoritos() {
    return leerLocal("movieExplorerFavoritos", []);
}

function guardarFavoritos(datos) {
    guardarLocal("movieExplorerFavoritos", datos);
}

function obtenerValoraciones() {
    return leerLocal("movieExplorerValoraciones", {});
}

function guardarValoraciones(datos) {
    guardarLocal("movieExplorerValoraciones", datos);
}

function obtenerRecientes() {
    return leerLocal("movieExplorerRecientes", []);
}

function guardarRecientes(datos) {
    guardarLocal("movieExplorerRecientes", datos);
}

function obtenerListas() {
    return listasUsuario;
}

function guardarListas(listas) {
    listasUsuario = listas;
}

// ========================================
// BACKEND
// ========================================

function obtenerToken() {
    return localStorage.getItem("movieExplorerToken");
}



async function pedirBackend(ruta, opciones = {}) {
    const token = obtenerToken();

    const respuesta = await fetch(API_BACKEND + ruta, {
        ...opciones,
        headers: {
            "Content-Type": "application/json",
            ...(token ? {
                Authorization: `Bearer ${token}`
            } : {}),
            ...opciones.headers
        }
    });

    const resultado = await respuesta.json();

    if (respuesta.status === 401 && token) {
        localStorage.removeItem("movieExplorerToken");
        localStorage.removeItem("movieExplorerUsuario");

        pantallaAcceso.classList.remove("oculto");
modoAcceso = "login";
mensajeAcceso.textContent = "Tu sesión venció. Volvé a iniciar sesión.";

        throw new Error("Tu sesión venció. Volvé a iniciar sesión.");
    }

    if (!respuesta.ok) {
        throw new Error(
            resultado.mensaje || "Error al comunicarse con el servidor."
        );
    }

    return resultado;
}





function adaptarLista(lista) {
    return {
        ...lista,
        idBackend: lista._id,
        nombre: lista.nombre,
        publica: Boolean(lista.publica),
        peliculas: (lista.peliculas || []).map(pelicula => ({
            id: pelicula.tmdbId,
            title: pelicula.titulo,
            poster_path: pelicula.poster || ""
        }))
    };
}

async function cargarListasBackend() {
    const resultado = await pedirBackend("/listas/mis-listas");

    const listas = Array.isArray(resultado)
        ? resultado
        : resultado.listas || [];

    guardarListas(listas.map(adaptarLista));
}

async function crearListaBackend(nombre, publica = false) {
    const resultado = await pedirBackend("/listas", {
        method: "POST",
        body: JSON.stringify({
            nombre,
            publica,
            peliculas: []
        })
    });

    await cargarListasBackend();
    return resultado;
}

async function actualizarListaBackend(lista) {
    const peliculas = lista.peliculas.map(pelicula => ({
        tmdbId: pelicula.id,
        titulo: pelicula.title,
        poster: pelicula.poster_path || ""
    }));

    await pedirBackend(`/listas/${lista.idBackend}`, {
        method: "PUT",
        body: JSON.stringify({
            nombre: lista.nombre,
            publica: Boolean(lista.publica),
            peliculas
        })
    });

    await cargarListasBackend();
}

async function eliminarListaBackend(id) {
    await pedirBackend(`/listas/${id}`, {
        method: "DELETE"
    });

    await cargarListasBackend();
}

// ========================================
// FUNCIONES AUXILIARES
// ========================================

function escaparHTML(texto) {
    const elemento = document.createElement("div");
    elemento.textContent = String(texto ?? "");
    return elemento.innerHTML;
}

function obtenerAnio(pelicula) {
    if (!pelicula.release_date) return "Año desconocido";
    return pelicula.release_date.substring(0, 4);
}

function obtenerNombreGeneros(pelicula) {
    if (!pelicula.genre_ids && !pelicula.genres) return "";

    const ids = pelicula.genre_ids ||
        pelicula.genres.map(genero => genero.id);

    return ids
        .map(id => generos[id])
        .filter(Boolean)
        .slice(0, 2)
        .join(" · ");
}

function obtenerPoster(pelicula) {
    if (pelicula.poster_path) {
        return `${IMAGEN_BASE}${pelicula.poster_path}`;
    }

    return "";
}

function obtenerPeliculaPorId(id) {
    return peliculasConocidas.find(
        pelicula => pelicula.id === Number(id)
    );
}

async function pedirAPI(url) {
    const respuesta = await fetch(url);

    if (!respuesta.ok) {
        throw new Error(`Error de API: ${respuesta.status}`);
    }

    return respuesta.json();
}

function mostrarMensaje(texto, tipo = "agregado") {
    const anterior = document.querySelector(".mensaje-favorito");
    if (anterior) anterior.remove();

    const mensaje = document.createElement("div");
    mensaje.className = "mensaje-favorito";
    mensaje.classList.add(
        tipo === "eliminado"
            ? "mensaje-eliminado"
            : "mensaje-agregado"
    );

    mensaje.textContent = texto;
    document.body.appendChild(mensaje);

    setTimeout(() => mensaje.remove(), 2500);
}

function actualizarIconos() {
    if (window.lucide) {
        lucide.createIcons();
    }
}

// ========================================
// NAVEGACIÓN
// ========================================

function mostrarVista(nombre) {
    if (nombre === "publicas") {
        vistaExplorar.classList.add("oculto");
        vistaListasPublicas.classList.remove("oculto");

        botonVerExplorar.classList.remove("activo");
        botonVerListasPublicas.classList.add("activo");
    } else {
        vistaListasPublicas.classList.add("oculto");
        vistaExplorar.classList.remove("oculto");

        botonVerListasPublicas.classList.remove("activo");
        botonVerExplorar.classList.add("activo");
    }
}

botonVerExplorar.addEventListener("click", () => {
    mostrarVista("explorar");
});

botonVerListasPublicas.addEventListener("click", async () => {
    mostrarVista("publicas");
    await cargarListasPublicas();
});

// ========================================
// LISTAS PÚBLICAS
// ========================================


async function cargarListasPublicas() {
    catalogoListasPublicas.innerHTML =
        '<p class="perfil-vacio">Cargando listas públicas...</p>';

    try {
        const resultado = await pedirBackend("/listas/publicas");

        const listas = Array.isArray(resultado)
            ? resultado
            : resultado.listas || [];

        catalogoListasPublicas.innerHTML = "";

        if (listas.length === 0) {
            catalogoListasPublicas.innerHTML =
                '<p class="perfil-vacio">Todavía no hay listas públicas.</p>';
            return;
        }

        listas.forEach(lista => {
            const tarjeta = document.createElement("article");
            tarjeta.className = "tarjeta-lista-publica";

            const creador = lista.usuario?.nombre || "Usuario";
            const cantidad = lista.peliculas?.length || 0;

            tarjeta.innerHTML = `
                <div class="etiqueta-lista-publica">
                    LISTA PÚBLICA
                </div>

                <h3>${escaparHTML(lista.nombre)}</h3>

                <p class="creador-lista">
                    Creada por ${escaparHTML(creador)}
                </p>

                <div class="info-lista-publica">
                    <span>🎬 ${cantidad} ${cantidad === 1 ? "película" : "películas"}</span>
                    <span class="ver-lista-texto">Ver lista →</span>
                </div>
            `;

            tarjeta.addEventListener("click", () => {
                abrirDetalleListaPublica(lista);
            });

            catalogoListasPublicas.appendChild(tarjeta);
        });

    } catch (error) {
        console.error(error);
        catalogoListasPublicas.innerHTML =
            '<p class="perfil-vacio">No se pudieron cargar las listas públicas.</p>';
    }
}


// ========================================
// FILTROS Y URL DE DISCOVER
// ========================================

function crearURLDiscover() {
    const parametros = new URLSearchParams();

    parametros.set("api_key", API_KEY);
    parametros.set("language", "es-ES");
    parametros.set("sort_by", filtroOrden.value || "popularity.desc");
    parametros.set("page", paginaActual);
    parametros.set("include_adult", "false");

    if (filtroGenero.value) {
        parametros.set("with_genres", filtroGenero.value);
    }

    const epoca = filtroEpoca.value;

    if (epoca) {
        if (epoca === "before-1970") {
            parametros.set("primary_release_date.lte", "1969-12-31");
        } else {
            const [inicio, fin] = epoca.split("-");

            parametros.set(
                "primary_release_date.gte",
                `${inicio}-01-01`
            );

            parametros.set(
                "primary_release_date.lte",
                `${fin}-12-31`
            );
        }
    }

    return `${URL_BASE}/discover/movie?${parametros.toString()}`;
}

// ========================================
// MOSTRAR PELÍCULAS
// ========================================

function mostrarPeliculas(peliculas) {
    contenedorPeliculas.innerHTML = "";

    if (!peliculas || peliculas.length === 0) {
        contenedorPeliculas.innerHTML = `
            <p class="sin-resultados">
                No encontramos películas con esos criterios.
            </p>
        `;
        return;
    }

    const favoritos = obtenerFavoritos();

    peliculasConocidas = [
        ...peliculasConocidas.filter(
            existente => !peliculas.some(
                pelicula => pelicula.id === existente.id
            )
        ),
        ...peliculas
    ];

    peliculas.forEach(pelicula => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta";

        const poster = obtenerPoster(pelicula);
        const anio = obtenerAnio(pelicula);
        const nombresGeneros = obtenerNombreGeneros(pelicula);
        const esFavorito = favoritos.includes(pelicula.id);

        tarjeta.innerHTML = `
            <div class="poster">
                <img
                    src="${poster}"
                    alt="${escaparHTML(pelicula.title)}"
                    loading="lazy"
                >

                <button
                    class="favorito ${esFavorito ? "activo" : ""}"
                    aria-label="Agregar a favoritos"
                >
                    <i data-lucide="heart"></i>
                </button>

                <div class="info-pelicula">
                    <p class="valoracion">
                        <i data-lucide="star"></i>
                        ${pelicula.vote_average
                            ? pelicula.vote_average.toFixed(1)
                            : "—"}
                    </p>

                    <h3>${escaparHTML(pelicula.title)}</h3>

                    <p class="datos">
                        ${anio}${nombresGeneros
                            ? ` · ${escaparHTML(nombresGeneros)}`
                            : ""}
                    </p>
                </div>
            </div>
        `;

        const botonFavorito = tarjeta.querySelector(".favorito");

        botonFavorito.addEventListener("click", evento => {
            evento.stopPropagation();
            cambiarFavorito(pelicula, botonFavorito);
        });

        tarjeta.addEventListener("click", () => abrirDetalle(pelicula));

        contenedorPeliculas.appendChild(tarjeta);
    });

    actualizarIconos();
}

// ========================================
// CARGAR PELÍCULAS
// ========================================

async function cargarPeliculas() {
    modoBusqueda = false;

    contenedorPeliculas.innerHTML =
        '<p class="sin-resultados">Cargando películas...</p>';

    try {
        const datos = await pedirAPI(crearURLDiscover());

        mostrarPeliculas(datos.results);

        numeroPagina.textContent = paginaActual;
        paginaAnterior.disabled = paginaActual <= 1;
        paginaSiguiente.disabled = paginaActual >= datos.total_pages;

    } catch (error) {
        console.error(error);

        contenedorPeliculas.innerHTML =
            '<p class="sin-resultados">No se pudieron cargar las películas.</p>';
    }
}

// ========================================
// BUSCAR PELÍCULAS
// ========================================

async function buscarPeliculas() {
    const texto = inputBusqueda.value.trim();

    if (!texto) {
        paginaActual = 1;
        cargarPeliculas();
        return;
    }

    modoBusqueda = true;
    contenedorPeliculas.innerHTML =
        '<p class="sin-resultados">Buscando películas...</p>';

    try {
        const parametros = new URLSearchParams();

        parametros.set("api_key", API_KEY);
        parametros.set("language", "es-ES");
        parametros.set("query", texto);
        parametros.set("page", paginaActual);
        parametros.set("include_adult", "false");

        const datos = await pedirAPI(
            `${URL_BASE}/search/movie?${parametros.toString()}`
        );

        let resultados = datos.results || [];

        if (filtroGenero.value) {
            const genero = Number(filtroGenero.value);

            resultados = resultados.filter(pelicula =>
                pelicula.genre_ids?.includes(genero)
            );
        }

        if (filtroEpoca.value) {
            resultados = resultados.filter(pelicula => {
                if (!pelicula.release_date) return false;

                const anio = Number(pelicula.release_date.substring(0, 4));

                if (filtroEpoca.value === "before-1970") {
                    return anio < 1970;
                }

                const [inicio, fin] = filtroEpoca.value
                    .split("-")
                    .map(Number);

                return anio >= inicio && anio <= fin;
            });
        }

        resultados = ordenarResultados(resultados);
        mostrarPeliculas(resultados);

        numeroPagina.textContent = paginaActual;
        paginaAnterior.disabled = paginaActual <= 1;
        paginaSiguiente.disabled =
            paginaActual >= (datos.total_pages || 1);

    } catch (error) {
        console.error(error);

        contenedorPeliculas.innerHTML =
            '<p class="sin-resultados">Ocurrió un error al buscar.</p>';
    }
}

function ordenarResultados(peliculas) {
    const orden = filtroOrden.value;

    return [...peliculas].sort((a, b) => {
        if (orden === "vote_average.desc") {
            return (b.vote_average || 0) - (a.vote_average || 0);
        }

        if (orden === "primary_release_date.desc") {
            return (b.release_date || "").localeCompare(a.release_date || "");
        }

        if (orden === "primary_release_date.asc") {
            return (a.release_date || "").localeCompare(b.release_date || "");
        }

        return (b.popularity || 0) - (a.popularity || 0);
    });
}

// ========================================
// EVENTOS DE BÚSQUEDA Y FILTROS
// ========================================

function actualizarResultados() {
    paginaActual = 1;

    if (inputBusqueda.value.trim()) {
        buscarPeliculas();
    } else {
        cargarPeliculas();
    }
}

paginaAnterior.addEventListener("click", () => {
    if (paginaActual > 1) {
        paginaActual--;

        if (inputBusqueda.value.trim()) {
            buscarPeliculas();
        } else {
            cargarPeliculas();
        }
    }
});


paginaSiguiente.addEventListener("click", () => {
    paginaActual++;

    if (inputBusqueda.value.trim()) {
        buscarPeliculas();
    } else {
        cargarPeliculas();
    }
});

botonBuscar.addEventListener("click", () => {
    paginaActual = 1;
    buscarPeliculas();
});

inputBusqueda.addEventListener("keydown", evento => {
    if (evento.key === "Enter") {
        paginaActual = 1;
        buscarPeliculas();
    }
});

filtroGenero.addEventListener("change", actualizarResultados);
filtroEpoca.addEventListener("change", actualizarResultados);
filtroOrden.addEventListener("change", actualizarResultados);

botonLimpiarFiltros.addEventListener("click", () => {
    filtroGenero.value = "";
    filtroEpoca.value = "";
    filtroOrden.value = "popularity.desc";
    inputBusqueda.value = "";
    paginaActual = 1;
    cargarPeliculas();
});

// ========================================
// FAVORITOS
// ========================================

function cambiarFavorito(pelicula, boton = null) {
    const favoritos = obtenerFavoritos();
    const indice = favoritos.indexOf(pelicula.id);

    let mensaje;
    let tipo;

    if (indice === -1) {
        favoritos.push(pelicula.id);
        mensaje = "Agregada a favoritos";
        tipo = "agregado";
    } else {
        favoritos.splice(indice, 1);
        mensaje = "Eliminada de favoritos";
        tipo = "eliminado";
    }

    guardarFavoritos(favoritos);

    if (boton) {
        boton.classList.toggle("activo", tipo === "agregado");
    }

    actualizarBotonFavorito();
    mostrarMensaje(mensaje, tipo);
}

function actualizarBotonFavorito() {
    if (!peliculaSeleccionada) return;

    const esFavorito = obtenerFavoritos().includes(
        peliculaSeleccionada.id
    );

    detalleFavorito.innerHTML = esFavorito
        ? '<i data-lucide="heart"></i> Quitar de favoritos'
        : '<i data-lucide="heart"></i> Agregar a favoritos';

    detalleFavorito.classList.toggle("activo", esFavorito);
    actualizarIconos();
}

detalleFavorito.addEventListener("click", () => {
    if (peliculaSeleccionada) {
        cambiarFavorito(peliculaSeleccionada);
    }
});

// ========================================
// RECIENTES
// ========================================

function agregarARecientes(pelicula) {
    let recientes = obtenerRecientes();

    recientes = recientes.filter(id => id !== pelicula.id);
    recientes.unshift(pelicula.id);

    guardarRecientes(recientes.slice(0, 10));
}

// ========================================
// DETALLE DE PELÍCULA
// ========================================

function abrirDetalle(pelicula) {
    peliculaSeleccionada = pelicula;

    agregarARecientes(pelicula);

    detallePoster.src = obtenerPoster(pelicula);
    detallePoster.alt = pelicula.title || "Póster de película";
    detalleTitulo.textContent = pelicula.title || "Sin título";

    detalleValoracion.textContent = pelicula.vote_average
        ? `★ ${pelicula.vote_average.toFixed(1)} / 10`
        : "Sin valoraciones";

    const anio = obtenerAnio(pelicula);
    const nombresGeneros = obtenerNombreGeneros(pelicula);

    detalleDatos.textContent = `${anio}${
        nombresGeneros ? ` · ${nombresGeneros}` : ""
    }`;

    detalleSinopsis.textContent =
        pelicula.overview || "No hay una sinopsis disponible.";

    actualizarBotonFavorito();
    actualizarEstrellas();
    actualizarBotonAgregarLista();

    detallePelicula.classList.remove("detalle-oculto");
}

cerrarDetalle.addEventListener("click", () => {
    detallePelicula.classList.add("detalle-oculto");
});

detallePelicula.addEventListener("click", evento => {
    if (evento.target === detallePelicula) {
        detallePelicula.classList.add("detalle-oculto");
    }
});

// ========================================
// VALORACIÓN PERSONAL
// ========================================

function actualizarEstrellas() {
    if (!peliculaSeleccionada) return;

    const valoraciones = obtenerValoraciones();
    const guardada = valoraciones[peliculaSeleccionada.id] || 0;

    estrellas.querySelectorAll("button").forEach(boton => {
        const rating = Number(boton.dataset.rating);

        boton.classList.toggle(
            "seleccionada",
            rating <= guardada
        );
    });
}

estrellas.addEventListener("click", evento => {
    const boton = evento.target.closest("button[data-rating]");

    if (!boton || !peliculaSeleccionada) return;

    const rating = Number(boton.dataset.rating);
    const valoraciones = obtenerValoraciones();

    valoraciones[peliculaSeleccionada.id] = rating;
    guardarValoraciones(valoraciones);

    actualizarEstrellas();
    mostrarMensaje(`Valoración guardada: ${rating}/5`);
});

// ========================================
// BOTÓN AGREGAR A UNA LISTA
// ========================================

const botonAgregarLista = document.createElement("button");

botonAgregarLista.id = "detalle-agregar-lista";
botonAgregarLista.type = "button";
botonAgregarLista.textContent = "＋ Agregar a una lista";

Object.assign(botonAgregarLista.style, {
    width: "fit-content",
    marginTop: "12px",
    padding: "11px 16px",
    border: "1px solid #65418A",
    borderRadius: "8px",
    backgroundColor: "#292039",
    color: "#D8B4FE",
    fontFamily: "Inter, sans-serif",
    fontSize: "13px",
    cursor: "pointer"
});

detalleFavorito.insertAdjacentElement("afterend", botonAgregarLista);

function actualizarBotonAgregarLista() {
    botonAgregarLista.textContent = obtenerListas().length
        ? "＋ Agregar a una lista"
        : "＋ Crear una lista";
}

botonAgregarLista.addEventListener("click", () => {
    if (!peliculaSeleccionada) return;

    if (!obtenerToken()) {
        mostrarMensaje("Iniciá sesión para guardar películas en listas.", "eliminado");
        return;
    }

    if (obtenerListas().length === 0) {
        peliculaPendienteLista = peliculaSeleccionada;
        abrirModalCrearLista();
        return;
    }

    mostrarSelectorListas();
});

function mostrarSelectorListas() {
    const listas = obtenerListas();

    const anterior = $("selector-listas");
    if (anterior) anterior.remove();

    const selector = document.createElement("div");
    selector.id = "selector-listas";

    Object.assign(selector.style, {
        position: "fixed",
        inset: "0",
        zIndex: "5000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        backgroundColor: "rgba(0,0,0,0.75)"
    });

    const caja = document.createElement("div");

    Object.assign(caja.style, {
        width: "380px",
        maxWidth: "100%",
        maxHeight: "80vh",
        overflowY: "auto",
        padding: "25px",
        backgroundColor: "#18181b",
        border: "1px solid #393044",
        borderRadius: "14px",
        color: "white",
        fontFamily: "Inter, sans-serif"
    });

    const titulo = document.createElement("h3");
    titulo.textContent = "Agregar a una lista";
    caja.appendChild(titulo);

    const descripcion = document.createElement("p");
    descripcion.textContent =
        `Elegí dónde guardar "${peliculaSeleccionada.title}".`;
    caja.appendChild(descripcion);

    listas.forEach((lista, indice) => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.textContent =
            `${lista.nombre} (${lista.peliculas.length})`;

        Object.assign(boton.style, {
            display: "block",
            width: "100%",
            marginTop: "10px",
            padding: "13px",
            textAlign: "left",
            border: "1px solid #393044",
            borderRadius: "8px",
            backgroundColor: "#292039",
            color: "white",
            cursor: "pointer"
        });

        boton.addEventListener("click", async () => {
            selector.remove();
            await agregarPeliculaALista(indice);
        });

        caja.appendChild(boton);
    });

    const cancelar = document.createElement("button");
    cancelar.type = "button";
    cancelar.textContent = "Cancelar";
    cancelar.addEventListener("click", () => selector.remove());

    caja.appendChild(cancelar);
    selector.appendChild(caja);

    selector.addEventListener("click", evento => {
        if (evento.target === selector) selector.remove();
    });

    document.body.appendChild(selector);
}

async function agregarPeliculaALista(indice) {
    if (!peliculaSeleccionada) return;

    const lista = obtenerListas()[indice];

    if (!lista) {
        mostrarMensaje("No se encontró esa lista.", "eliminado");
        return;
    }

    const yaExiste = lista.peliculas.some(
        pelicula => Number(pelicula.id) === peliculaSeleccionada.id
    );

    if (yaExiste) {
        mostrarMensaje("La película ya está en esa lista.", "eliminado");
        return;
    }

    lista.peliculas.push({
        id: peliculaSeleccionada.id,
        title: peliculaSeleccionada.title,
        poster_path: peliculaSeleccionada.poster_path || ""
    });

    try {
        await actualizarListaBackend(lista);
        actualizarBotonAgregarLista();
        mostrarMensaje(`Agregada a "${lista.nombre}"`);
    } catch (error) {
        console.error(error);
        mostrarMensaje(error.message, "eliminado");
    }
}

// ========================================
// PELÍCULA DESTACADA
// ========================================

async function cargarHero() {
    try {
        const parametros = new URLSearchParams();

        parametros.set("api_key", API_KEY);
        parametros.set("language", "es-ES");
        parametros.set("sort_by", "popularity.desc");
        parametros.set("page", "1");
        parametros.set("include_adult", "false");

        const datos = await pedirAPI(
            `${URL_BASE}/discover/movie?${parametros.toString()}`
        );

        if (!datos.results?.length) return;

        const pelicula = datos.results[
            Math.floor(Math.random() * datos.results.length)
        ];

        peliculaHero = pelicula;

        heroTitulo.textContent = pelicula.title || "Película destacada";
        heroDescripcion.textContent = pelicula.overview ||
            "Descubrí nuevas películas para ver.";

        heroAnio.textContent = obtenerAnio(pelicula);

        heroValoracion.textContent = pelicula.vote_average
            ? `★ ${pelicula.vote_average.toFixed(1)}`
            : "Sin valoración";

        if (pelicula.backdrop_path) {
            document.querySelector(".hero").style.setProperty(
                "--hero-fondo",
                `url("${IMAGEN_GRANDE}${pelicula.backdrop_path}")`
            );
        }

        if (!peliculasConocidas.some(p => p.id === pelicula.id)) {
            peliculasConocidas.push(pelicula);
        }

    } catch (error) {
        console.error(error);
        heroTitulo.textContent = "Descubrí algo nuevo";
        heroDescripcion.textContent =
            "Explorá películas y encontrá tu próxima favorita.";
    }
}

heroBoton.addEventListener("click", () => {
    if (peliculaHero) abrirDetalle(peliculaHero);
});

// ========================================
// PANEL DE PERFIL
// ========================================

function abrirPanelPerfil() {
    panelPerfil.classList.add("abierto");
    fondoPerfil.classList.remove("oculto");
    actualizarIconos();
}

function cerrarPanelPerfil() {
    panelPerfil.classList.remove("abierto");
    fondoPerfil.classList.add("oculto");
}

botonPerfil.addEventListener("click", abrirPanelPerfil);
cerrarPerfil.addEventListener("click", cerrarPanelPerfil);
fondoPerfil.addEventListener("click", cerrarPanelPerfil);

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        detallePelicula.classList.add("detalle-oculto");
        cerrarPanelPerfil();
        modalCrearLista.classList.add("oculto");
    }
});

// ========================================
// PELÍCULAS EN EL PERFIL
// ========================================

function buscarPeliculasGuardadas(ids) {
    return ids.map(item => {
        if (typeof item === "object" && item !== null) {
            return {
                id: item.id ?? item.tmdbId,
                title: item.title ?? item.titulo,
                poster_path: item.poster_path ?? item.poster ?? "",
                release_date: item.release_date || ""
            };
        }

        return obtenerPeliculaPorId(item);
    }).filter(Boolean);
}

function mostrarPeliculasPerfil(peliculas, textoVacio) {
    contenidoPerfil.innerHTML = "";

    if (peliculas.length === 0) {
        contenidoPerfil.innerHTML =
            `<p class="perfil-vacio">${escaparHTML(textoVacio)}</p>`;
        return;
    }

    peliculas.forEach(pelicula => {
        const elemento = document.createElement("div");
        elemento.className = "pelicula-perfil";

        elemento.innerHTML = `
            <img
                src="${obtenerPoster(pelicula)}"
                alt="${escaparHTML(pelicula.title)}"
                loading="lazy"
            >

            <div>
                <p>${escaparHTML(pelicula.title)}</p>
                <span class="pelicula-subtitulo">
                    ${obtenerAnio(pelicula)}
                </span>
            </div>
        `;

        elemento.addEventListener("click", async () => {
            let completa = obtenerPeliculaPorId(pelicula.id) || pelicula;

            if (!completa.overview) {
                try {
                    completa = await pedirAPI(
                        `${URL_BASE}/movie/${pelicula.id}?api_key=${API_KEY}&language=es-ES`
                    );

                    if (completa.genres) {
                        completa.genre_ids = completa.genres.map(g => g.id);
                    }
                } catch (error) {
                    console.error(error);
                }
            }

            abrirDetalle(completa);
            cerrarPanelPerfil();
        });

        contenidoPerfil.appendChild(elemento);
    });
}

// ========================================
// VER FAVORITOS
// ========================================

verFavoritos.addEventListener("click", async () => {
    tituloPerfilContenido.textContent = "Mis favoritos";

    const ids = obtenerFavoritos();
    const peliculas = buscarPeliculasGuardadas(ids);

    mostrarPeliculasPerfil(
        peliculas,
        "Todavía no tenés películas favoritas."
    );

    const faltantes = ids.filter(id =>
        !peliculas.some(pelicula => pelicula.id === id)
    );

    if (faltantes.length) {
        const cargadas = await Promise.all(
            faltantes.map(async id => {
                try {
                    return await pedirAPI(
                        `${URL_BASE}/movie/${id}?api_key=${API_KEY}&language=es-ES`
                    );
                } catch (error) {
                    console.error(error);
                    return null;
                }
            })
        );

        mostrarPeliculasPerfil(
            [...peliculas, ...cargadas.filter(Boolean)],
            "Todavía no tenés películas favoritas."
        );
    }
});

// ========================================
// MODAL CREAR Y EDITAR LISTAS
// ========================================

function abrirModalCrearLista() {
    if (!obtenerToken()) {
        mostrarMensaje("Iniciá sesión para crear listas.", "eliminado");
        return;
    }

    listaEditandoId = null;

    modalCrearLista.querySelector("h2").textContent = "Crear una lista";
    modalCrearLista.querySelector(".modal-lista-descripcion").textContent =
        "Organizá tus películas en una nueva colección.";

    $("confirmar-crear-lista").textContent = "Crear lista";

    nombreNuevaLista.value = "";
    privacidadNuevaLista.value = "false";

    modalCrearLista.classList.remove("oculto");
    nombreNuevaLista.focus();
}

function abrirModalEditarLista(lista) {
    listaEditandoId = lista.idBackend;

    modalCrearLista.querySelector("h2").textContent = "Editar lista";
    modalCrearLista.querySelector(".modal-lista-descripcion").textContent =
        "Modificá el nombre y la privacidad de tu colección.";

    $("confirmar-crear-lista").textContent = "Guardar cambios";

    nombreNuevaLista.value = lista.nombre;
    privacidadNuevaLista.value = String(Boolean(lista.publica));

    modalCrearLista.classList.remove("oculto");
    nombreNuevaLista.focus();
}

function cerrarModalCrearLista() {
    modalCrearLista.classList.add("oculto");
    formularioCrearLista.reset();
    listaEditandoId = null;
}

crearLista.addEventListener("click", abrirModalCrearLista);
cerrarModalLista.addEventListener("click", cerrarModalCrearLista);
cancelarCrearLista.addEventListener("click", cerrarModalCrearLista);

modalCrearLista.addEventListener("click", evento => {
    if (evento.target === modalCrearLista) {
        cerrarModalCrearLista();
    }
});

formularioCrearLista.addEventListener("submit", async evento => {
    evento.preventDefault();

    const nombre = nombreNuevaLista.value.trim();
    const publica = privacidadNuevaLista.value === "true";

    if (!nombre) {
        mostrarMensaje("Ingresá un nombre para la lista.", "eliminado");
        return;
    }

    const boton = $("confirmar-crear-lista");
    boton.disabled = true;

    try {
        if (listaEditandoId) {
            const lista = obtenerListas().find(
                item => item.idBackend === listaEditandoId
            );

            if (!lista) {
                throw new Error("No se encontró la lista.");
            }

            lista.nombre = nombre;
            lista.publica = publica;

            await actualizarListaBackend(lista);

            cerrarModalCrearLista();
            tituloPerfilContenido.textContent = "Mis listas";
            mostrarListasPerfil();

            mostrarMensaje("Lista actualizada correctamente");

        } else {
            const existe = obtenerListas().some(lista =>
                lista.nombre.toLowerCase() === nombre.toLowerCase()
            );

            if (existe) {
                throw new Error("Ya existe una lista con ese nombre.");
            }

            await crearListaBackend(nombre, publica);

            cerrarModalCrearLista();

            if (peliculaPendienteLista) {
                const pelicula = peliculaPendienteLista;
                peliculaPendienteLista = null;

                const lista = obtenerListas()[0];

                if (lista) {
                    lista.peliculas.push({
                        id: pelicula.id,
                        title: pelicula.title,
                        poster_path: pelicula.poster_path || ""
                    });

                    await actualizarListaBackend(lista);
                }
            }

            tituloPerfilContenido.textContent = "Mis listas";
            mostrarListasPerfil();
            actualizarBotonAgregarLista();

            mostrarMensaje("Lista creada correctamente");
        }

    } catch (error) {
        console.error(error);
        mostrarMensaje(error.message, "eliminado");

    } finally {
        boton.disabled = false;
    }
});

// ========================================
// VER LISTAS PERSONALES
// ========================================

function mostrarListasPerfil() {
    const listas = obtenerListas();

    contenidoPerfil.innerHTML = "";

    if (listas.length === 0) {
        contenidoPerfil.innerHTML =
            '<p class="perfil-vacio">Todavía no creaste ninguna lista.</p>';
        return;
    }

    listas.forEach((lista, indice) => {
        const elemento = document.createElement("button");
        elemento.type = "button";
        elemento.className = "lista-perfil";

        const cantidad = lista.peliculas?.length || 0;

        elemento.innerHTML = `
            <span class="lista-perfil-icono">
                <i data-lucide="list-video"></i>
            </span>

            <span class="lista-perfil-info">
                <h4>${escaparHTML(lista.nombre)}</h4>
                <p>${cantidad} ${cantidad === 1 ? "película" : "películas"}</p>
                <p>${lista.publica ? "Pública" : "Privada"}</p>
            </span>

            <i data-lucide="chevron-right"></i>
        `;

        elemento.addEventListener("click", () => {
            mostrarContenidoLista(indice);
        });

        contenidoPerfil.appendChild(elemento);
    });

    actualizarIconos();
}

function mostrarContenidoLista(indice) {
    const lista = obtenerListas()[indice];

    if (!lista) return;

    tituloPerfilContenido.textContent = lista.nombre;
    contenidoPerfil.innerHTML = "";

    const peliculas = buscarPeliculasGuardadas(lista.peliculas || []);

    if (peliculas.length === 0) {
        contenidoPerfil.innerHTML = `
            <p class="perfil-vacio">
                Esta lista todavía no tiene películas.
                Abrí una película y usá “Agregar a una lista”.
            </p>
        `;
    } else {
        peliculas.forEach(pelicula => {
            const elemento = document.createElement("div");
            elemento.className = "pelicula-perfil";

            elemento.innerHTML = `
                <img
                    src="${obtenerPoster(pelicula)}"
                    alt="${escaparHTML(pelicula.title)}"
                    loading="lazy"
                >

                <div>
                    <p>${escaparHTML(pelicula.title)}</p>
                    <span class="pelicula-subtitulo">
                        ${obtenerAnio(pelicula)}
                    </span>
                </div>
            `;

            elemento.addEventListener("click", async () => {
                let completa = obtenerPeliculaPorId(pelicula.id) || pelicula;

                try {
                    completa = await pedirAPI(
                        `${URL_BASE}/movie/${pelicula.id}?api_key=${API_KEY}&language=es-ES`
                    );

                    if (completa.genres) {
                        completa.genre_ids = completa.genres.map(g => g.id);
                    }
                } catch (error) {
                    console.error(error);
                }

                abrirDetalle(completa);
                cerrarPanelPerfil();
            });

            contenidoPerfil.appendChild(elemento);
        });
    }

    // Editar lista
    const botonEditar = document.createElement("button");
    botonEditar.type = "button";
    botonEditar.textContent = "Editar lista";

    botonEditar.addEventListener("click", () => {
        abrirModalEditarLista(lista);
    });

    contenidoPerfil.appendChild(botonEditar);

    // Cambiar privacidad
   

    // Eliminar lista
    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.textContent = "Eliminar esta lista";

    Object.assign(botonEliminar.style, {
        width: "100%",
        marginTop: "15px",
        padding: "11px",
        border: "1px solid #633333",
        borderRadius: "8px",
        backgroundColor: "#2a1919",
        color: "#ffaaaa",
        cursor: "pointer",
        fontFamily: "Inter, sans-serif"
    });

    botonEliminar.addEventListener("click", async () => {
        if (!confirm(`¿Querés eliminar la lista "${lista.nombre}"?`)) {
            return;
        }

        try {
            await eliminarListaBackend(lista.idBackend);

            tituloPerfilContenido.textContent = "Mis listas";
            mostrarListasPerfil();
            actualizarBotonAgregarLista();

            mostrarMensaje("Lista eliminada correctamente");

        } catch (error) {
            console.error(error);
            mostrarMensaje(error.message, "eliminado");
        }
    });

    contenidoPerfil.appendChild(botonEliminar);
}

verListas.addEventListener("click", async () => {
    tituloPerfilContenido.textContent = "Mis listas";
    contenidoPerfil.innerHTML =
        '<p class="perfil-vacio">Cargando listas...</p>';

    try {
        await cargarListasBackend();
        mostrarListasPerfil();
    } catch (error) {
        console.error(error);

        contenidoPerfil.innerHTML =
            '<p class="perfil-vacio">No se pudieron cargar las listas.</p>';
    }
});

// ========================================
// VISTAS RECIENTEMENTE
// ========================================

verRecientes.addEventListener("click", async () => {
    tituloPerfilContenido.textContent = "Vistas recientemente";

    const ids = obtenerRecientes();

    if (ids.length === 0) {
        mostrarPeliculasPerfil(
            [],
            "Todavía no abriste ninguna película."
        );
        return;
    }

    const peliculas = buscarPeliculasGuardadas(ids);

    const faltantes = ids.filter(id =>
        !peliculas.some(pelicula => pelicula.id === id)
    );

    const cargadas = await Promise.all(
        faltantes.map(async id => {
            try {
                return await pedirAPI(
                    `${URL_BASE}/movie/${id}?api_key=${API_KEY}&language=es-ES`
                );
            } catch (error) {
                console.error(error);
                return null;
            }
        })
    );

    const todas = [...peliculas, ...cargadas.filter(Boolean)];

    const ordenadas = ids.map(id =>
        todas.find(pelicula => pelicula.id === id)
    ).filter(Boolean);

    mostrarPeliculasPerfil(
        ordenadas,
        "Todavía no abriste ninguna película."
    );
});

// ========================================
// LOGIN Y REGISTRO
// ========================================

cambiarAcceso.addEventListener("click", () => {
    modoAcceso = modoAcceso === "login" ? "registro" : "login";

    const esRegistro = modoAcceso === "registro";

    tituloAcceso.textContent = esRegistro
        ? "Crear cuenta"
        : "Bienvenido a Movie Explorer";

    subtituloAcceso.textContent = esRegistro
        ? "Registrate para crear y compartir tus listas."
        : "Iniciá sesión para acceder a tus listas y películas.";

    campoNombre.classList.toggle("oculto", !esRegistro);
    inputNombre.required = esRegistro;

    botonAcceso.textContent = esRegistro
        ? "Registrarme"
        : "Iniciar sesión";

    cambiarAcceso.textContent = esRegistro
        ? "¿Ya tenés cuenta? Iniciá sesión"
        : "¿No tenés cuenta? Registrate";

    mensajeAcceso.textContent = "";
});

formularioAcceso.addEventListener("submit", async evento => {
    evento.preventDefault();

    mensajeAcceso.style.color = "#fca5a5";
    mensajeAcceso.textContent = "Procesando...";
    botonAcceso.disabled = true;

    const datos = {
        email: inputEmail.value.trim(),
        password: inputPassword.value
    };

    if (modoAcceso === "registro") {
        datos.nombre = inputNombre.value.trim();
    }

    try {
        const ruta = modoAcceso === "registro"
            ? "/usuarios/registro"
            : "/usuarios/login";

        const respuesta = await fetch(API_BACKEND + ruta, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        const resultado = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(resultado.mensaje || "Ocurrió un error.");
        }

        if (modoAcceso === "registro") {
            mensajeAcceso.style.color = "#86efac";
            mensajeAcceso.textContent =
                "Cuenta creada correctamente. Ahora iniciá sesión.";

            modoAcceso = "login";

            tituloAcceso.textContent = "Bienvenido a Movie Explorer";
            subtituloAcceso.textContent =
                "Iniciá sesión para acceder a tus listas y películas.";

            campoNombre.classList.add("oculto");
            inputNombre.required = false;

            botonAcceso.textContent = "Iniciar sesión";
            cambiarAcceso.textContent = "¿No tenés cuenta? Registrate";

            inputEmail.value = datos.email;
            inputPassword.value = "";

            return;
        }

        if (!resultado.token) {
            throw new Error("El servidor no devolvió el token.");
        }

        localStorage.setItem("movieExplorerToken", resultado.token);

        const usuario = resultado.usuario || resultado.user || {
            nombre: datos.email,
            email: datos.email
        };

        localStorage.setItem(
            "movieExplorerUsuario",
            JSON.stringify(usuario)
        );

        pantallaAcceso.classList.add("oculto");
        actualizarPerfilUsuario();

        await cargarListasBackend();

        actualizarBotonAgregarLista();
        mostrarMensaje("Sesión iniciada correctamente");

    } catch (error) {
        mensajeAcceso.style.color = "#fca5a5";
        mensajeAcceso.textContent = error.message;

    } finally {
        botonAcceso.disabled = false;
    }
});

// ========================================
// CONTINUAR SIN CUENTA
// ========================================

continuarSinCuenta.addEventListener("click", () => {
    pantallaAcceso.classList.add("oculto");
});

// ========================================
// PERFIL DEL USUARIO
// ========================================

function actualizarPerfilUsuario() {
    const usuario = leerLocal("movieExplorerUsuario", null);

    if (!usuario) return;

    const cabecera = panelPerfil.querySelector(".perfil-cabecera");

    if (!cabecera) return;

    const titulo = cabecera.querySelector("h2");
    const descripcion = cabecera.querySelector("p");
    const avatar = cabecera.querySelector(".avatar");

    if (titulo) titulo.textContent = usuario.nombre || "Mi perfil";
    if (descripcion) descripcion.textContent = usuario.email || "";

    if (avatar) {
        avatar.textContent =
            (usuario.nombre || "M").charAt(0).toUpperCase();
    }
}

// ========================================
// CERRAR SESIÓN
// ========================================

botonCerrarSesion.addEventListener("click", () => {
    localStorage.removeItem("movieExplorerToken");
    localStorage.removeItem("movieExplorerUsuario");

    listasUsuario = [];
    peliculaPendienteLista = null;

    pantallaAcceso.classList.remove("oculto");
    panelPerfil.classList.remove("abierto");
    fondoPerfil.classList.add("oculto");

    formularioAcceso.reset();

    tituloAcceso.textContent = "Bienvenido a Movie Explorer";
    subtituloAcceso.textContent =
        "Iniciá sesión para acceder a tus listas y películas.";

    botonAcceso.textContent = "Iniciar sesión";

    campoNombre.classList.add("oculto");
    inputNombre.required = false;

    modoAcceso = "login";

    cambiarAcceso.textContent = "¿No tenés cuenta? Registrate";
    mensajeAcceso.textContent = "";

    actualizarBotonAgregarLista();
});

// ========================================
// MANTENER SESIÓN
// ========================================

if (obtenerToken()) {
    pantallaAcceso.classList.add("oculto");
    actualizarPerfilUsuario();

    cargarListasBackend()
        .then(() => actualizarBotonAgregarLista())
        .catch(error => {
            console.error("Error al cargar las listas:", error);
        });
}

// ========================================
// INICIO
// ========================================

cargarHero();
cargarPeliculas();
actualizarIconos();




// ========================================
// DETALLE DE LISTAS PUBLICAS Y COMENTARIOS
// ========================================

async function abrirDetalleListaPublica(lista) {

    // Eliminar una ventana anterior si quedó abierta
    const anterior = document.getElementById("modal-detalle-lista");
    if (anterior) anterior.remove();

    // Crear ventana
    const modal = document.createElement("div");
    modal.id = "modal-detalle-lista";

    modal.innerHTML = `
        <div class="contenido-detalle-lista">

            <button class="cerrar-detalle-lista" id="cerrar-detalle-lista">
                ×
            </button>

            <section class="detalle-peliculas">
                <h2>${escaparHTML(lista.nombre)}</h2>
                <p class="creador-lista">
                    Creada por ${escaparHTML(lista.usuario?.nombre || "Usuario")}
                </p>

                <h3>Películas</h3>

                <div id="peliculas-del-detalle"></div>
            </section>

            <section class="detalle-comentarios">
                <h3>Comentarios</h3>

                <div id="comentarios-del-detalle">
                    <p>Cargando comentarios...</p>
                </div>

                <form id="formulario-comentario" class="formulario-comentario">
                    <textarea
                        id="texto-nuevo-comentario"
                        placeholder="Escribí un comentario..."
                        required
                    ></textarea>

                    <button type="submit">Publicar comentario</button>
                </form>
            </section>

        </div>
    `;

    document.body.appendChild(modal);

    // Cerrar ventana
    document.getElementById("cerrar-detalle-lista")
        .addEventListener("click", () => modal.remove());

    modal.addEventListener("click", (evento) => {
        if (evento.target === modal) modal.remove();
    });

    // Mostrar películas
    const contenedorPeliculas =
        document.getElementById("peliculas-del-detalle");

    
if (lista.peliculas && lista.peliculas.length > 0) {

    contenedorPeliculas.innerHTML = lista.peliculas.map(pelicula => {
        const poster = pelicula.poster || pelicula.poster_path || "";

        const imagen = poster.startsWith("http")
            ? poster
            : poster
                ? `${IMAGEN_BASE}${poster}`
                : "";

        return `
            <div class="detalle-pelicula-item">
                ${imagen
                    ? `<img src="${escaparHTML(imagen)}" alt="${escaparHTML(pelicula.titulo || "Película")}">`
                    : ""
                }
                <span>${escaparHTML(pelicula.titulo || "Película")}</span>
            </div>
        `;
    }).join("");

} else {
    contenedorPeliculas.innerHTML =
        '<p class="perfil-vacio">Esta lista todavía no tiene películas.</p>';
}


    // Cargar comentarios
    async function cargarComentarios() {

        const contenedor =
            document.getElementById("comentarios-del-detalle");

        try {
            const resultado = await pedirBackend(
                `/comentarios/${lista._id}`
            );

            const comentarios = Array.isArray(resultado)
                ? resultado
                : resultado.comentarios || [];

            if (comentarios.length === 0) {
                contenedor.innerHTML =
                    '<p class="perfil-vacio">Todavía no hay comentarios. ¡Sé el primero!</p>';
                return;
            }

            contenedor.innerHTML = comentarios.map(comentario => {

                const autor = comentario.usuario?.nombre || "Usuario";

                return `
                    <div class="comentario-publico">
                        <strong>${escaparHTML(autor)}</strong>

                        <p>${escaparHTML(comentario.texto || "")}</p>

                        <button
                            type="button"
                            class="eliminar-comentario"
                            data-id="${escaparHTML(comentario._id)}"
                        >
                            Eliminar
                        </button>
                    </div>
                `;
            }).join("");

            // El backend comprueba si el usuario tiene permiso para borrar
            contenedor.querySelectorAll(".eliminar-comentario")
                .forEach(boton => {

                    boton.addEventListener("click", async () => {

                        const id = boton.dataset.id;

                        if (!confirm("¿Querés eliminar este comentario?")) {
                            return;
                        }

                        try {
                            await pedirBackend(`/comentarios/${id}`, {
                                method: "DELETE"
                            });

                            await cargarComentarios();

                        } catch (error) {
                            alert("No tenés permiso para eliminar este comentario.");
                            console.error(error);
                        }
                    });
                });

        } catch (error) {
            console.error(error);
            contenedor.innerHTML =
                '<p>No se pudieron cargar los comentarios.</p>';
        }
    }

    await cargarComentarios();

    // Publicar comentario
    document.getElementById("formulario-comentario")
        .addEventListener("submit", async (evento) => {

            evento.preventDefault();

            const campo =
                document.getElementById("texto-nuevo-comentario");

            const texto = campo.value.trim();

            if (!texto) return;

            try {
                await pedirBackend("/comentarios", {
                    method: "POST",
                    body: JSON.stringify({
                        texto: texto,
                        lista: lista._id
                    })
                });

                campo.value = "";
                await cargarComentarios();

            } catch (error) {
                console.error(error);
                alert("No se pudo publicar el comentario. Verificá que hayas iniciado sesión.");
            }
        });
}
