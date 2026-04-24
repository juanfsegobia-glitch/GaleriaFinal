body {
    background-color: #B9AEA2;
}

.galeria {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
}

.galeria img {
    width: 100%;
    border: 3px solid #ccc;
    border-radius: 8px;
    transition: transform 0.3s;
}

.galeria img:hover {
    transform: scale(1.05);
}

.modal {
    display: none;
    position: fixed;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.9);
    top: 0;
    left: 0;
}

.modal-contenido {
    display: block;
    margin: auto;
    max-width: 80%;
    margin-top: 50px;
}

.cerrar {
    position: absolute;
    top: 20px;
    right: 40px;
    color: white;
    font-size: 40px;
    cursor: pointer;
}

.carrusel {
    position: relative;
    width: 80%;
    margin: auto;
    overflow: hidden;
}

.contenedor {
    display: flex;
    transition: transform 0.5s ease;
}

.contenedor img {
    width: 100%;
    max-width: 300px;
    margin: 10px;
    border-radius: 10px;
}

/* Botones */
.prev, .next {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    font-size: 30px;
    background: rgba(0,0,0,0.5);
    color: white;
    border: none;
    cursor: pointer;
    padding: 10px;
}

.prev { left: 0; }
.next { right: 0; }