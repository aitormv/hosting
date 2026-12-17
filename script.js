window.addEventListener("load", baile);

let puntuacion = 0;
const marcador = document.querySelector("#texto");

function baile() {
    const modelo = document.querySelectorAll(".modelo");
    modelo.forEach((m) => {
        m.setAttribute(
            "animation",
            "property: rotation; to: 0 360 0; dur: 10000; dir: alternate; loop: true; easing: easeInOutSine"
        );
        m.addEventListener("click", () => {
            puntuacion += 1;
            if (puntuacion >= 14) {
                marcador.setAttribute("text", "value", "Felicidades");
            } else {
                marcador.setAttribute("text", "value", `Puntuacion: ${puntuacion}`);
            }
            m.remove();
        });
    });
}