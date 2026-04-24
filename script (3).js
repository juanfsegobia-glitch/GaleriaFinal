<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Carrusel de Imágenes</title>

<style>
body {
    font-family: Arial, sans-serif;
    text-align: center;
}

/* CONTENEDOR PRINCIPAL */
.carrusel {
    position: relative;
    width: 80%;
    margin: auto;
    overflow: hidden;
}

/* CONTENEDOR DE IMÁGENES */
.contenedor {
    display: flex;
    transition: transform 0.5s ease;
}

/* IMÁGENES */
.contenedor img {
    width: 300px;
    margin: 10px;
    border-radius: 10px;
    border: 3px solid #70644C;
}

/* BOTONES */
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

</style>
</head>

<body>

<h1>Galeria</h1>

<div class="carrusel">
    <button class="prev">&#10094;</button>

    <div class="contenedor">
        <img src="https://i.pinimg.com/1200x/d2/5b/ed/d25beda1d057b69b58d922f9a8ac1a64.jpg">
        <img src="https://i.pinimg.com/736x/b4/d1/88/b4d18848d6950b94155d512325ebe301.jpg">
        <img src="https://i.pinimg.com/1200x/a4/ce/f1/a4cef1f69cd69050afaa9e77647f7239.jpg">
        <img src="https://i.pinimg.com/736x/f0/e0/cf/f0e0cf61780a5dbf58338fb007508bc6.jpg">
        <img src="https://i.pinimg.com/1200x/e8/29/2c/e8292c390ebb3a8419a18f50123b67b1.jpg">
        <img src="https://i.pinimg.com/736x/3f/61/40/3f61409594cc685b4e57c02d96844caa.jpg">
    </div>

    <button class="next">&#10095;</button>
</div>

<script>
const contenedor = document.querySelector(".contenedor");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let index = 0;

function moverCarrusel() {
    const img = document.querySelector(".contenedor img");
    const ancho = img.clientWidth + 20; // ancho + margen
    contenedor.style.transform = `translateX(-${index * ancho}px)`;
}

next.addEventListener("click", () => {
    index++;
    if (index > 5) index = 0; // vuelve al inicio
    moverCarrusel();
});

prev.addEventListener("click", () => {
    index--;
    if (index < 0) index = 5; // va al final
    moverCarrusel();
});

/* Movimiento automático */
setInterval(() => {
    index++;
    if (index > 5) index = 0;
    moverCarrusel();
}, 3000);
</script>

</body>
</html>