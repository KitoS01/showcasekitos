const pokemons = [
    {
        nombre: "pinsir",
        region: "Hoenn",
        ot: true,
        fecha: "25/08/2026",
        encuentros: 34314
    },
    {
        nombre: "floatzel",
        region: "Sinnoh",
        ot: true,
        fecha: "18/08/2026",
        encuentros: 94937
    },
    {
        nombre: "beedrill",
        region: "Kanto",
        ot: true,
        fecha: "01/08/2026",
        encuentros: 43524
    },
    {
        nombre: "loudred",
        region: "Hoenn",
        ot: true,
        fecha: "18/06/2026",
        encuentros: 714
    },
    {
        nombre: "swadloon",
        region: "Teselia",
        ot: true,
        fecha: "16/06/2026",
        encuentros: 60431
    },
    {
        nombre: "poliwag",
        region: "Kanto",
        ot: true,
        fecha: "19/05/2026",
        encuentros: 24828
    },
    {
        nombre: "budew",
        region: "Sinnoh",
        ot: true,
        fecha: "01/05/2026",
        encuentros: 22088
    },
    {
        nombre: "magikarp",
        region: "Johto",
        ot: true,
        fecha: "01/04/2026",
        encuentros: 3185
    },
    {
        nombre: "joltik",
        region: "Teselia",
        ot: true,
        fecha: "30/03/2026",
        encuentros: 2894
    },
    {
        nombre: "flaaffy",
        region: "Johto",
        ot: true,
        fecha: "28/03/2026",
        encuentros: 32542
    },
    {
        nombre: "gabite",
        region: "Sinnoh",
        ot: true,
        fecha: "20/03/2026",
        encuentros: 34112
    },
    {
        nombre: "jigglypuff",
        region: "Teselia",
        ot: true,
        fecha: "18/02/2026",
        encuentros: 43165
    },
    {
        nombre: "horsea",
        region: "Johto",
        ot: true,
        fecha: "31/01/2026",
        encuentros: 18843
    },
    {
        nombre: "karrablast",
        region: "Teselia",
        ot: true,
        fecha: "13/01/2026",
        encuentros: 25169
    },
    {
        nombre: "heatmor",
        region: "Teselia",
        ot: true,
        fecha: "11/01/2026",
        encuentros: 18780
    },
    {
        nombre: "vanillish",
        region: "Teselia",
        ot: true,
        fecha: "30/12/2025",
        encuentros: 14830
    },
    {
        nombre: "hoothoot",
        region: "Sinnoh",
        ot: true,
        fecha: "26/11/2025",
        encuentros: 17539
    },
    {
        nombre: "deino",
        region: "Teselia",
        ot: true,
        fecha: "18/11/2025",
        encuentros: 18171
    },
    {
        nombre: "dratini",
        region: "Johto",
        ot: true,
        fecha: "27/10/2025",
        encuentros: 62257
    },
    {
        nombre: "litwick",
        region: "Teselia",
        ot: true,
        fecha: "09/10/2025",
        encuentros: 12550
    },
    {
        nombre: "sneasel",
        region: "Sinnoh",
        ot: true,
        fecha: "25/09/2025",
        encuentros: 20056
    },
    {
        nombre: "shelmet",
        region: "Teselia",
        ot: true,
        fecha: "13/09/2025",
        encuentros: 22554
    },
    {
        nombre: "lanturn",
        region: "Hoenn",
        ot: true,
        fecha: "02/09/2025",
        encuentros: 33934
    },
    {
        nombre: "golett",
        region: "Teselia",
        ot: true,
        fecha: "13/08/2025",
        encuentros: 15661
    },
    {
        nombre: "Smeargle",
        region: "Hoenn",
        ot: true,
        fecha: "08/08/2025",
        encuentros: 21350
    },
    {
        nombre: "Ariados",
        region: "Hoenn",
        ot: true,
        fecha: "24/07/2025",
        encuentros: 23688
    },
    {
        nombre: "budew",
        region: "Sinnoh",
        ot: true,
        fecha: "17/07/2025",
        encuentros: 22554
    },
    {
        nombre: "woobat",
        region: "Teselia",
        ot: true,
        fecha: "12/07/2025",
        encuentros: 5331
    },
    {
        nombre: "mienfoo",
        region: "Teselia",
        ot: true,
        fecha: "05/07/2025",
        encuentros: 0
    },
    {
        nombre: "gastrodon",
        region: "Sinnoh",
        ot: true,
        fecha: "29/06/2025",
        encuentros: 0
    },
    {
        nombre: "koffing",
        region: "Johto",
        ot: true,
        fecha: "18/06/2025",
        encuentros: 0
    },
    {
        nombre: "onix",
        region: "Kanto",
        ot: true,
        fecha: "08/06/2025",
        encuentros: 0
    },
    {
        nombre: "shuppet",
        region: "Hoenn",
        ot: true,
        fecha: "29/05/2025",
        encuentros: 0
    }

];


const container =
    document.getElementById("pokemonContainer");

const buscador =
    document.getElementById("buscador");

const filtroRegion =
    document.getElementById("filtroRegion");


/* =========================
   CONSULTAR POKEAPI
========================= */

async function obtenerPokemon(nombre) {

    try {

        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`
        );

        if (!response.ok) {
            throw new Error(
                `No se encontró ${nombre}`
            );
        }

        const data =
            await response.json();

        return data;

    }
    catch (error) {

        console.error(
            "Error consultando PokéAPI:",
            error
        );

        return null;
    }
}


/* =========================
   OBTENER IMAGEN SHINY
========================= */

function obtenerImagenShiny(data) {

    if (!data) {
        return "";
    }

    return (
        // GIF shiny animado de Pokémon Black / White
        data.sprites
            ?.versions
            ?.["generation-v"]
            ?.["black-white"]
            ?.animated
            ?.front_shiny

        ||

        // Si no existe GIF, sprite shiny estático de Black / White
        data.sprites
            ?.versions
            ?.["generation-v"]
            ?.["black-white"]
            ?.front_shiny

        ||

        // Si tampoco existe, sprite shiny general
        data.sprites
            ?.front_shiny

        ||

        // Último respaldo
        data.sprites
            ?.front_default

        ||

        ""
    );
}


/* =========================
   MOSTRAR POKEMON
========================= */

async function mostrarPokemons(lista) {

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
                                    ${pokemon.fecha}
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
                                                .toLocaleString()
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


/* =========================
   CAPITALIZAR
========================= */

function capitalizar(texto) {

    return (
        texto.charAt(0).toUpperCase()
        +
        texto.slice(1)
    );
}


/* =========================
   ESTADÍSTICAS
========================= */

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


/* =========================
   FILTROS
========================= */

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
                        .includes(texto);


                const coincideRegion =
                    region === "todos"
                    ||
                    pokemon.region === region;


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


/* =========================
   EVENTOS
========================= */

buscador.addEventListener(
    "input",
    filtrarPokemons
);


filtroRegion.addEventListener(
    "change",
    filtrarPokemons
);


/* =========================
   INICIO
========================= */

mostrarPokemons(
    pokemons
);

actualizarEstadisticas();
