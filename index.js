document.addEventListener('DOMContentLoaded', function() {

    createStars();

    const planets = document.querySelectorAll('.container div');
    console.log(planets);

    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    document.body.appendChild(tooltip);

    planets.forEach(planet => {
        planet.addEventListener('click', function(event) {
            const description = this.getAttribute('data-description');
            tooltip.textContent = description;
            tooltip.style.left = `${event.pageX + 5}px`;
            tooltip.style.top = `${event.pageY + 5}px`;
            tooltip.classList.add('visible');
            event.stopPropagation();
        });
    });

    document.addEventListener('click', function() {
        tooltip.classList.remove('visible');
    });
});

function createStars(){
    const container = document.querySelector("body");
    for(let i = 0; i < 1000; i++){
        const star = document.createElement("div");
        star.className = 'star';
        star.style.width = ".1px";
        star.style.height = ".1px";

        star.style.top = Math.random() * 100 + "%";
        star.style.left = Math.random() * 100 + "%";

        container.appendChild(star);
    }
}

function updateZoomFix() {
    const zoom = window.devicePixelRatio;
    document.documentElement.style.setProperty('--zoom', zoom);
}

updateZoomFix();
window.addEventListener('resize', updateZoomFix);
