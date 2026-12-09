import { MongoClient } from "mongodb";

let clientPromise;

// ============================================
// CONEXION A MONGODB
// ============================================

function conectarMongo() {

    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error("Falta MONGODB_URI");
    }

    if (!clientPromise) {

        const client = new MongoClient(uri, {
            maxPoolSize: 5,
            serverSelectionTimeoutMS: 10000
        });

        clientPromise = client.connect()
            .catch(async error => {

                clientPromise = undefined;

                await client.close().catch(() => {});

                throw error;
            });
    }

    return clientPromise;
}

// ============================================
// API POKEMONS
// ============================================

export default async function handler(req, res) {

    res.setHeader("Cache-Control", "no-store");

    if (req.method !== "GET") {

        res.setHeader("Allow", "GET");

        return res.status(405).json({
            error: "Método no permitido"
        });
    }

    try {

        const client = await conectarMongo();

        // BASE DE DATOS
        const db = client.db(
            process.env.MONGODB_DB || "pokemonShowcase"
        );

        // COLECCION
        const collection =
            process.env.MONGODB_COLLECTION || "pokemons";

        // CONSULTAR POKEMON
        const pokemons = await db
            .collection(collection)
            .find({}, {
                projection: {
                    _id: 0,
                    nombre: 1,
                    region: 1,
                    ot: 1,
                    fecha: 1,
                    encuentros: 1
                }
            })
            .sort({
                fecha: -1,
                _id: -1
            })
            .toArray();

        return res.status(200).json(pokemons);

    } catch (error) {

        console.error(
            "Error MongoDB:",
            error.name,
            error.message
        );

        return res.status(500).json({
            error: "Error obteniendo los Pokémon"
        });
    }
}