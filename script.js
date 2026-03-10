const btnSim = document.getElementById("btnSim");
const btnNao = document.getElementById("btnNao");

btnSim.addEventListener("click", aceitar);
btnNao.addEventListener("mouseover", desviar);
btnNao.addEventListener("click", desviar);

function aceitar() {
    alert("Você aceitou namorar comigo! (*ᴗ͈ˬᴗ͈)ꕤ*.ﾟ");
    location.href = "https://www.tiktok.com/@veckk.lyrics/video/7560664569018961164?q=I%20Wanna%20Be%20Yours&t=1773172477241"
}

function desviar() {
    btnNao.style.position = "absolute";
    btnNao.style.bottom = geraPosicao(10, 90);
    btnNao.style.left = geraPosicao(10, 90);

    console.log("Desviei otaro 凸( •̀_•́ )凸")
}

function geraPosicao(min, max){
    return (Math.random() * (max - min) + min) + "%";
}