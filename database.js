const { Client } = require("pg");

const client = new Client({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "SUKUNA2012",
    database: "tienda_ropa"
});

async function conectar() {
    try {
        await client.connect();
        console.log("Conexión a PostgreSQL exitosa");
    } catch (error) {
        console.error("Error de conexión:", error.message);
    } finally {
        await client.end();
    }
}

conectar();
