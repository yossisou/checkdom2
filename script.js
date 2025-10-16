document.addEventListener('DOMContentLoaded', function() {
    let btnChangeColor = document.getElementById('change-color-btn');
    let div = document.getElementById('color-box');

    function getRandomColor() {
        const lettres = "0123456789ABCDEF";
        let color = "#";
        for (let index = 0; index < 6; index++) {
            const randomIndex = Math.floor(Math.random() * 16);
            color += lettres[randomIndex];
        }
        console.log("randomColor", color);
        return color;
    }
    btnChangeColor.addEventListener('click', function() {
        let codeColor = getRandomColor();
        div.style.backgroundColor = codeColor;
    });
});
