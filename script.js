let pokemons = [];


const container =
    document.getElementById(
        "pokemonContainer"
    );

const buscador =
    document.getElementById(
        "buscador"
    );

const filtroRegion =
    document.getElementById(
        "filtroRegion"
    );


// ============================================
// API PROPIA
// ============================================

const API_URL =
    "http://localhost:3000/api/pokemons";


// ============================================
// CARGAR POKEMON DESDE MONGODB
// ============================================

async function cargarPokemons() {

    try {

        container.innerHTML = `
            <div class="loading">
                Cargando Pokémon...
            </div>
        `;


        const response =
            await fetch(
                API_URL
            );


        if (!response.ok) {

            throw new Error(
                "No fue posible obtener los Pokémon"
            );
        }


        pokemons =
            await response.json();


        await mostrarPokemons(
            pokemons
        );


        actualizarEstadisticas();

    }
    catch (error) {

        console.error(
            "Error cargando Pokémon:",
            error
        );


        container.innerHTML = `
            <div class="loading">
                Error cargando Pokémon.
            </div>
        `;
    }
}


// ============================================
// POKEAPI
// ============================================

async function obtenerPokemon(
    nombre
) {

    try {

        const response =
            await fetch(
                `https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`
            );


        if (!response.ok) {

            throw new Error(
                `No se encontró ${nombre}`
            );
        }


        return await response.json();

    }
    catch (error) {

        console.error(
            "Error consultando PokéAPI:",
            error
        );

        return null;
    }
}


// ============================================
// IMAGEN SHINY
// ============================================

function obtenerImagenShiny(
    data
) {

    if (!data) {

        return "";
    }


    return (

        data.sprites
            ?.versions
            ?.["generation-v"]
            ?.["black-white"]
            ?.animated
            ?.front_shiny

        ||

        data.sprites
            ?.versions
            ?.["generation-v"]
            ?.["black-white"]
            ?.front_shiny

        ||

        data.sprites
            ?.front_shiny

        ||

        data.sprites
            ?.front_default

        ||

        ""
    );
}


// ============================================
// MOSTRAR POKEMON
// ============================================

async function mostrarPokemons(
    lista
) {

    if (
        lista.length === 0
    ) {

        container.innerHTML = `
            <div class="loading">
                No se encontraron Pokémon.
            </div>
        `;

        return;
    }


    container.innerHTML = `
        <div class="loading">
            Cargando Pokémon...
        </div>
    `;


    const tarjetas =
        await Promise.all(

            lista.map(
                async pokemon => {


                    const data =
                        await obtenerPokemon(
                            pokemon.nombre
                        );


                    const imagen =
                        obtenerImagenShiny(
                            data
                        );


                    const nombre =
                        data
                            ? data.name
                            : pokemon.nombre;


                    return `

                        <div class="pokemon-card">

                            <div class="pokemon-image">

                                ${
                                    imagen
                                    ?
                                    `
                                    <img
                                        src="${imagen}"
                                        alt="${nombre}"
                                    >
                                    `
                                    :
                                    `
                                    <div class="sin-imagen">
                                        Sin imagen
                                    </div>
                                    `
                                }

                            </div>


                            <div class="pokemon-info">

                                <span class="shiny-label">
                                    ✨ SHINY
                                </span>


                                <h3>
                                    ${capitalizar(nombre)}
                                </h3>


                                <p>
                                    🌎 Región:
                                    ${pokemon.region}
                                </p>


                                <p>
                                    👤 OT:
                                    ${
                                        pokemon.ot
                                        ? "Sí"
                                        : "No"
                                    }
                                </p>


                                <p>
                                    📅 Fecha:
                                    ${formatearFecha(
                                        pokemon.fecha
                                    )}
                                </p>


                                ${
                                    pokemon.encuentros > 0
                                    ?
                                    `
                                    <p>
                                        🎯 Encuentros:
                                        ${
                                            pokemon
                                                .encuentros
                                                .toLocaleString(
                                                    "es-MX"
                                                )
                                        }
                                    </p>
                                    `
                                    :
                                    ""
                                }


                                ${
                                    data
                                    ?
                                    `
                                    <p>
                                        #️⃣ Pokédex:
                                        #${data.id}
                                    </p>
                                    `
                                    :
                                    ""
                                }

                            </div>

                        </div>

                    `;
                }
            )
        );


    container.innerHTML =
        tarjetas.join("");
}


// ============================================
// FECHA
// ============================================

function formatearFecha(
    fecha
) {

    if (!fecha) {

        return "";
    }


    const date =
        new Date(fecha);


    return date.toLocaleDateString(
        "es-MX",
        {
            day:
                "2-digit",

            month:
                "2-digit",

            year:
                "numeric",

            timeZone:
                "UTC"
        }
    );
}


// ============================================
// CAPITALIZAR
// ============================================

function capitalizar(
    texto
) {

    return (
        texto
            .charAt(0)
            .toUpperCase()

        +

        texto.slice(1)
    );
}


// ============================================
// ESTADÍSTICAS
// ============================================

function actualizarEstadisticas() {

    document.getElementById(
        "totalShinys"
    ).textContent =
        pokemons.length;


    const totalOT =
        pokemons.filter(
            pokemon =>
                pokemon.ot
        ).length;


    document.getElementById(
        "totalOT"
    ).textContent =
        totalOT;


    const regiones =
        new Set(

            pokemons.map(
                pokemon =>
                    pokemon.region
            )
        );


    document.getElementById(
        "totalRegiones"
    ).textContent =
        regiones.size;
}


// ============================================
// FILTROS
// ============================================

async function filtrarPokemons() {

    const texto =
        buscador.value
            .toLowerCase()
            .trim();


    const region =
        filtroRegion.value;


    const resultado =
        pokemons.filter(
            pokemon => {


                const coincideNombre =
                    pokemon.nombre
                        .toLowerCase()
                        .includes(
                            texto
                        );


                const coincideRegion =
                    region === "todos"

                    ||

                    pokemon.region ===
                        region;


                return (
                    coincideNombre
                    &&
                    coincideRegion
                );
            }
        );


    await mostrarPokemons(
        resultado
    );
}


// ============================================
// EVENTOS
// ============================================

buscador.addEventListener(
    "input",
    filtrarPokemons
);


filtroRegion.addEventListener(
    "change",
    filtrarPokemons
);


// ============================================
// INICIO
// ============================================

cargarPokemons();