create database if not exists bd_proyecto_microservicios;
use bd_proyecto_microservicios;
CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion TEXT NULL,
    precio float(8,2),
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);