CREATE TABLE tipo_usuario (
	id_tipo INT AUTO_INCREMENT PRIMARY KEY,
    ds_tipo VARCHAR(255)
);

create table usuario (
	id_usuario int AUTO_INCREMENT PRIMARY KEY,
    ds_usuario varchar(255) NOT NULL,
    id_tipo INT NOT NULL,
    
    CONSTRAINT fk_usuario_tipo
		FOREIGN KEY (id_tipo)
        REFERENCES tipo_usuario(id_tipo)
);

create table categoria (
	id_categoria INT PRIMARY KEY AUTO_INCREMENT,
    ds_categoria VARCHAR(45) NOT NULL
);

create table produto (
	id_produto INT PRIMARY KEY,
    ds_produto VARCHAR(255) NOT NULL,
    nm_qtd_produto INT NOT NULL,
    id_categoria INT,
    
    CONSTRAINT fk_categoria
		FOREIGN KEY (id_categoria)
        REFERENCES categoria(id_categoria)
)