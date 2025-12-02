CREATE LOGIN jardineriaUser 
WITH PASSWORD = 'Jardineria123*';

-- Darle acceso
USE jardineria;
GO

CREATE USER jardineriaUser FOR LOGIN jardineriaUser;

--  Asignar permisos
ALTER ROLE db_datareader ADD MEMBER jardineriaUser;
ALTER ROLE db_datawriter ADD MEMBER jardineriaUser;
GRANT EXECUTE TO jardineriaUser;