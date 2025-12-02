const config = {
  user: "jardineriaUser",
  password: "Jardineria123*",
  server: "localhost",          // <-- SIN barras, SIN punto
  database: "jardineria",
  options: {
    encrypt: false,
    trustServerCertificate: true,
    instanceName: "SQLESPRESS"   // <-- INSTANCIA AQUÍ
  }
};

module.exports = config;
  