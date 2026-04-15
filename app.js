$(document).ready(function () {
    $('.carousel').carousel();
});

const changeBgImg = (bgImgUrl, title) => {

    const banner = document.querySelector('.banner');
    const contents = document.querySelectorAll('.content');

    banner.style.backgroundImage = `url(./img/${bgImgUrl})`;
    banner.style.backgroundPosition = "center";
    banner.style.backgroundSize = "cover";

    contents.forEach(content => {
        content.classList.remove('active');

        if (content.classList.contains(title)) {
            content.classList.add('active');
        }
    });
};

const toggleVideo = (videoUrl) => {
    const trailer = document.querySelector('.trailer');
    const video = document.querySelector('video');

    if (videoUrl) {
        // Se tem URL, troca o vídeo e dá play
        video.src = videoUrl;
        video.play();
    } else {
        // Se não tem URL (clique no X), pausa e reseta
        video.pause();
        video.currentTime = 0;
    }

    trailer.classList.toggle('active');
};