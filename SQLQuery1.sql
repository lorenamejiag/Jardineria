CREATE TABLE Empleados (
    codigo_empleado INT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido1 VARCHAR(50) NOT NULL,
    apellido2 VARCHAR(50) NULL,
    extension VARCHAR(10) NULL,
    email VARCHAR(100) NOT NULL,
    codigo_oficina VARCHAR(10) NOT NULL,
    codigo_jefe INT NULL,
    puesto VARCHAR(50) NOT NULL
);

CREATE PROCEDURE [dbo].[ListarClientes]
AS
BEGIN

    SELECT * FROM cliente

END;

CREATE PROCEDURE [dbo].[Sp_crearEmpleado]
    @codigo_empleado INT,
    @nombre VARCHAR(50),
    @apellido1 VARCHAR(50),
    @apellido2 VARCHAR(50) = NULL,
    @extension VARCHAR(10) = NULL,
    @email VARCHAR(100),
    @codigo_oficina VARCHAR(10),
    @codigo_jefe INT = NULL,
    @puesto VARCHAR(50)
AS
BEGIN
    SET NOCOUNT ON;

    -- Validaci�n b�sica: evitar duplicados por c�digo
    IF EXISTS (SELECT 1 FROM Empleados WHERE codigo_empleado = @codigo_empleado)
    BEGIN
        RAISERROR('El c�digo de empleado ya existe.', 16, 1);
        RETURN;
    END

    -- Insertar el empleado
    INSERT INTO Empleados (
        codigo_empleado,
        nombre,
        apellido1,
        apellido2,
        extension,
        email,
        codigo_oficina,
        codigo_jefe,
        puesto
    )
    VALUES (
        @codigo_empleado,
        @nombre,
        @apellido1,
        @apellido2,
        @extension,
        @email,
        @codigo_oficina,
        @codigo_jefe,
        @puesto
    );
END;