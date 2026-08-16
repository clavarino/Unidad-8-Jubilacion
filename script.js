let edad = Number(prompt("Ingresá tu edad:"));
let genero = prompt("¿Sos hombre o mujer?").toLowerCase();

if ((genero === "mujer" && edad >= 60) || (genero === "hombre" && edad >= 65)) {
    alert("Podés jubilarte.");
} else {
    alert("Todavía no podés jubilarte.");
}