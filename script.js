const btn = document.getElementById("btn");
const vd = document.getElementById("div-color");

let index = 0;

const rainbowColors = [
    "#FF0000", // rojo
    "#FF1A00",
    "#FF3300",
    "#FF4D00",
    "#FF6600", // naranja rojizo
    "#FF8000",
    "#FF9900",
    "#FFB300",
    "#FFCC00", // amarillo naranja
    "#FFE600",
    "#FFFF00", // amarillo
    "#E6FF00",
    "#CCFF00",
    "#B3FF00",
    "#99FF00", // amarillo verdoso
    "#80FF00",
    "#66FF00",
    "#4DFF00",
    "#33FF00", // verde lima
    "#1AFF00",
    "#00FF00", // verde
    "#00FF1A",
    "#00FF33",
    "#00FF4D",
    "#00FF66", // verde aqua
    "#00FF80",
    "#00FF99",
    "#00FFB3",
    "#00FFCC", // turquesa
    "#00FFE6",
    "#00FFFF", // cyan
    "#00E6FF",
    "#00CCFF",
    "#00B3FF",
    "#0099FF", // azul claro
    "#0080FF",
    "#0066FF",
    "#004DFF",
    "#0033FF", // azul
    "#001AFF",
    "#0000FF", // azul puro
    "#1A00FF",
    "#3300FF",
    "#4D00FF",
    "#6600FF", // violeta
    "#8000FF",
    "#9900FF",
    "#B300FF",
    "#CC00FF", // púrpura
    "#E600FF",
    "#FF00FF", // magenta
    "#FF00E6",
    "#FF00CC",
    "#FF00B3",
    "#FF0099", // rosa fuerte
    "#FF0080",
    "#FF0066",
    "#FF004D",
    "#FF0033",
    "#FF001A",
    "#FF0000", // vuelve a rojo
];
const crazyColors = [
    "#FFB3BA",
    "#BAFFC9",
    "#BAE1FF",
    "#FFDAC1",
    "#E2F0CB",
    "#D5AAFF",
    "#A0E7E5",
    "#F9D5E5",
    "#FCF6BD",
    "#BDE0FE",
    "#FFCFD2",
    "#E0BBE4",
    "#74C69D",
    "#90E0EF",
    "#FFC6FF",
    "#C8B6FF",
    "#B8F2E6",
    "#FFD6A5",
    "#FDFFB6",
    "#CAFFBF",
];

btn.addEventListener("click", () => {
    vd.style.backgroundColor = rainbowColors[index];

    index++;

    if (index >= rainbowColors.length) {
        index = 0;
    }
});
