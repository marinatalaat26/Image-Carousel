const carouselElement = document.querySelector('#myCarousel');

const carousel = new bootstrap.Carousel(carouselElement, {
    interval: 3000,   
    ride: 'carousel', 
    pause: 'hover',   
    wrap: true        
});


document.querySelector('.carousel-control-next').addEventListener('click', () => {
    carousel.next();
});

document.querySelector('.carousel-control-prev').addEventListener('click', () => {
    carousel.prev();
});


const indicators = document.querySelectorAll('.carousel-indicators button');

indicators.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        carousel.to(index);
    });
});
