// Elementos da Dom
const hr = document.querySelector(".horas");
const min = document.querySelector(".minutos");
const seg = document.querySelector(".segundos");

// Função para atualizar o relógio a cada segundo
const cronos = setInterval(function time() {
    // Obter a data e hora atual
    let dataHoje = new Date();
    let horas = dataHoje.getHours();
    let minutos = dataHoje.getMinutes();
    let segundos = dataHoje.getSeconds();

    // Adicionar zero à esquerda para horas, minutos e segundos menores que 10
    if (horas < 10){
        horas = "0" + horas;
    } else if(minutos < 10){
        minutos = "0" + minutos;
    } else if(segundos < 10){
        segundos = "0" + segundos;
    }

    // Atualizar o conteúdo dos elementos HTML com as horas, minutos e segundos
    hr.textContent = horas;
    min.textContent = minutos;
    seg.textContent = segundos;
});


