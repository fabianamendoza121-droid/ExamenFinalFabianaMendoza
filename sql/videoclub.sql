-- =========================================================
-- Base de datos: videoclub
-- =========================================================

CREATE DATABASE IF NOT EXISTS videoclub CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE videoclub;

CREATE TABLE IF NOT EXISTS socios (
    cod_socio    INT AUTO_INCREMENT PRIMARY KEY,
    nom_socio    VARCHAR(45) NOT NULL,
    ape_socio    VARCHAR(45) NOT NULL,
    dir_socio    VARCHAR(45),
    tel_socio    VARCHAR(45),
    f_ing_socio  DATE NOT NULL
);

CREATE TABLE IF NOT EXISTS peliculas (
    cod_pelicula     INT AUTO_INCREMENT PRIMARY KEY,
    titulo_pelicula  VARCHAR(45) NOT NULL,
    anio_pelicula    INT,
    duracion         INT
);

CREATE TABLE IF NOT EXISTS actores (
    cod_actor    INT AUTO_INCREMENT PRIMARY KEY,
    nom_actor    VARCHAR(45) NOT NULL,
    ape_actor    VARCHAR(45) NOT NULL,
    nacion_actor VARCHAR(45)
);

CREATE TABLE IF NOT EXISTS generos (
    cod_generos  INT AUTO_INCREMENT PRIMARY KEY,
    desc_generos VARCHAR(45) NOT NULL
);

CREATE TABLE IF NOT EXISTS idiomas (
    cod_idioma  INT AUTO_INCREMENT PRIMARY KEY,
    desc_idioma VARCHAR(45) NOT NULL
);

CREATE TABLE IF NOT EXISTS copias (
    cod_copias     INT AUTO_INCREMENT PRIMARY KEY,
    cod_pelicula   INT NOT NULL,
    formato_copia  VARCHAR(45),
    estado_copia   VARCHAR(45),
    FOREIGN KEY (cod_pelicula) REFERENCES peliculas(cod_pelicula)
);

-- Nota: la FK correcta va acá (alquileres -> socios), no en la tabla socios.
CREATE TABLE IF NOT EXISTS alquileres (
    cod_alquileres INT AUTO_INCREMENT PRIMARY KEY,
    cod_copias     INT NOT NULL,
    cod_socio      INT NOT NULL,
    fecha_inicio   DATE NOT NULL,
    fecha_dev      DATE,
    FOREIGN KEY (cod_copias) REFERENCES copias(cod_copias),
    FOREIGN KEY (cod_socio) REFERENCES socios(cod_socio)
);

CREATE TABLE IF NOT EXISTS peliculas_has_generos (
    peliculas_cod_pelicula INT NOT NULL,
    generos_cod_generos    INT NOT NULL,
    PRIMARY KEY (peliculas_cod_pelicula, generos_cod_generos),
    FOREIGN KEY (peliculas_cod_pelicula) REFERENCES peliculas(cod_pelicula),
    FOREIGN KEY (generos_cod_generos) REFERENCES generos(cod_generos)
);

CREATE TABLE IF NOT EXISTS peliculas_has_idiomas (
    peliculas_cod_pelicula INT NOT NULL,
    idiomas_cod_idioma     INT NOT NULL,
    PRIMARY KEY (peliculas_cod_pelicula, idiomas_cod_idioma),
    FOREIGN KEY (peliculas_cod_pelicula) REFERENCES peliculas(cod_pelicula),
    FOREIGN KEY (idiomas_cod_idioma) REFERENCES idiomas(cod_idioma)
);

CREATE TABLE IF NOT EXISTS peliculas_has_actores (
    peliculas_cod_pelicula INT NOT NULL,
    actores_cod_actor      INT NOT NULL,
    PRIMARY KEY (peliculas_cod_pelicula, actores_cod_actor),
    FOREIGN KEY (peliculas_cod_pelicula) REFERENCES peliculas(cod_pelicula),
    FOREIGN KEY (actores_cod_actor) REFERENCES actores(cod_actor)
);

-- Datos de ejemplo
INSERT INTO socios (nom_socio, ape_socio, dir_socio, tel_socio, f_ing_socio) VALUES
('Fabiana', 'Mendoza', 'Villarrica, Paraguay', '0981123456', '2024-03-15'),
('Carlos', 'Gimenez', 'Asunción, Paraguay', '0982654321', '2023-11-02');
