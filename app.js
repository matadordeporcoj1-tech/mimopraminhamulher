const fotos = ["imagens/amordaminhavida1.jpg","imagens/amordaminhavida2.jpg","imagens/amordaminhavida3.jpg","imagens/amordaminhavida4.jpg","imagens/amordaminhavida5.jpg","imagens/amordaminhavida6.jpg"]
const frases = ["Você me enfeitiçou corpo e alma, e eu a amo… amo… amo","Desde o primeiro momento em que a vi, meus sentimentos foram impressionados de uma forma que nunca se apagou.","Você deve permitir que eu lhe diga o quanto eu a admiro e a amo ardentemente","Eu lutaria contra o mundo por você.","Seus olhos me encantaram mais do que qualquer outra coisa no mundo.","A vaidade e o orgulho são coisas diferentes, embora as palavras sejam usadas como sinônimos. O orgulho diz respeito à opinião que temos de nós mesmos; a vaidade, ao que queremos que os outros pensem de nós."];

const maxPorCarta = 3;

function dividirFotos() {
    let grupos = [];
    for (let i = 0; i < fotos.length; i += maxPorCarta) {
        grupos.push(fotos.slice(i, i + maxPorCarta));
    }
    return grupos;
}

function render() {
    const container = document.getElementById("cards-container");
    container.innerHTML = "";

    const grupos = dividirFotos();

    grupos.forEach((grupo, index) => {
        const card = document.createElement("div");
        card.className = "card";

        grupo.forEach((foto, i) => {
            const img = document.createElement("img");
            img.src = foto;
            card.appendChild(img);

            if (frases[index * maxPorCarta + i]) {
                const p = document.createElement("p");
                p.innerText = frases[index * maxPorCarta + i];
                card.appendChild(p);
            }
        });

        container.appendChild(card);
    });
}

render();
