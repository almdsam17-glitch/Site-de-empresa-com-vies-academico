window.addEventListener("load", () => {

    const carousels = document.querySelectorAll(".carousel");

    carousels.forEach(carousel => {

        const imagens = carousel.querySelectorAll("img");

        let indice = 0;

        setInterval(() => {

            imagens[indice].classList.remove("active");

            indice++;

            if (indice >= imagens.length) {
                indice = 0;
            }

            imagens[indice].classList.add("active");

        }, 3000);

    });

});