const express = require("express");
const sql = require("mssql");
const config = require("./db");
const app = express();

app.use(express.json());
app.use(express.static("public"));

/* ============================================================
   🔹 RUTAS DE EMPLEADOS
   ============================================================ */

// ➤ CREAR empleado
app.post("/api/empleados", async (req, res) => {
    const {
        codigo_empleado,
        nombre,
        apellido1,
        apellido2,
        extension,
        email,
        codigo_oficina,
        codigo_jefe,
        puesto
    } = req.body;

    try {
        const pool = await sql.connect(config);
        const request = pool.request();

        request.input("codigo_empleado", sql.Int, codigo_empleado);
        request.input("nombre", sql.VarChar(50), nombre);
        request.input("apellido1", sql.VarChar(50), apellido1);
        request.input("apellido2", sql.VarChar(50), apellido2);
        request.input("extension", sql.VarChar(10), extension);
        request.input("email", sql.VarChar(100), email);
        request.input("codigo_oficina", sql.VarChar(10), codigo_oficina);
        request.input("codigo_jefe", sql.Int, codigo_jefe || null);
        request.input("puesto", sql.VarChar(50), puesto);

        await request.execute("Sp_crearEmpleado");

        return res.status(201).json({ message: "Empleado creado correctamente" });

    } catch (err) {
        console.error("❌ ERROR Sp_crearEmpleado:", err);
        return res.status(500).json({ error: err.message });
    }
});

// ➤ LISTAR empleados
app.get("/api/empleados", async (req, res) => {
    try {
        const pool = await sql.connect(config);
        const result = await pool.request().execute("Sp_listarEmpleados");
        return res.json(result.recordset || []);
    } catch (err) {
        console.error("❌ ERROR Sp_listarEmpleados:", err);
        return res.status(500).json({ error: err.message });
    }
});

// ➤ BUSCAR empleado por ID
app.get("/api/empleados/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);

        const pool = await sql.connect(config);
        const request = pool.request();

        request.input("codigo_empleado", sql.Int, id);
        const result = await request.execute("Sp_buscarEmpleado");

        return res.json(result.recordset[0] || null);

    } catch (err) {
        console.error("❌ ERROR Sp_buscarEmpleado:", err);
        return res.status(500).json({ error: err.message });
    }
});

// ➤ ACTUALIZAR empleado
app.put("/api/empleados/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const body = req.body;

        const pool = await sql.connect(config);
        const request = pool.request();

        request.input("codigo_empleado", sql.Int, id);
        request.input("nombre", sql.VarChar(50), body.nombre);
        request.input("apellido1", sql.VarChar(50), body.apellido1);
        request.input("apellido2", sql.VarChar(50), body.apellido2);
        request.input("extension", sql.VarChar(10), body.extension);
        request.input("email", sql.VarChar(100), body.email);
        request.input("codigo_oficina", sql.VarChar(10), body.codigo_oficina);
        request.input("codigo_jefe", sql.Int, body.codigo_jefe || null);
        request.input("puesto", sql.VarChar(50), body.puesto);

        await request.execute("Sp_actualizarEmpleado");

        return res.json({ message: "Empleado actualizado correctamente" });

    } catch (err) {
        console.error("❌ ERROR Sp_actualizarEmpleado:", err);
        return res.status(500).json({ error: err.message });
    }
});

// ➤ ELIMINAR empleado
app.delete("/api/empleados/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);

        const pool = await sql.connect(config);
        const request = pool.request();

        request.input("codigo_empleado", sql.Int, id);
        await request.execute("Sp_eliminarEmpleado");

        return res.json({ message: "Empleado eliminado correctamente" });

    } catch (err) {
        console.error("❌ ERROR Sp_eliminarEmpleado:", err);
        return res.status(500).json({ error: err.message });
    }
});


/* ============================================================
   🔹 RUTAS DE CLIENTES (AL FINAL PARA NO BLOQUEAR EMPLEADOS)
   ============================================================ */

// ➤ LISTAR clientes
app.get("/api/clientes", async (req, res) => {
    try {
        const pool = await sql.connect(config);
        const result = await pool.request().execute("ListarClientes");
        return res.json(result.recordset || []);
    } catch (err) {
        console.error("❌ ERROR ListarClientes:", err);
        return res.status(500).json({ error: err.message });
    }
});

// ➤ BUSCAR cliente por ID (SOLO si tienes SP para esto)
app.get("/api/clientes/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10);

        const pool = await sql.connect(config);
        const request = pool.request();

        request.input("IdCliente", sql.Int, id);
        const result = await request.execute("GetCliente"); // Cambiar si usas otro SP

        return res.json(result.recordset[0] || null);

    } catch (err) {
        console.error("❌ ERROR GetCliente:", err);
        return res.status(500).json({ error: err.message });
    }
});


/* ============================================================
   🔹 INICIO DE SERVIDOR
   ============================================================ */

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
    console.log(`Servidor Jardinería iniciado en http://localhost:${PORT}`)
);
