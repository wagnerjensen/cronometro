const botaoInicio = document.getElementById("inicio");
const botaoPause = document.getElementById("pause");
const botaoReset = document.getElementById("reset");

if (botaoInicio) {
    botaoInicio.addEventListener("click", iniciarCronometro);
}

if (botaoPause) {
    botaoPause.addEventListener("click", pausarCronometro);
}

if (botaoReset) {
    botaoReset.addEventListener("click", reiniciarCronometro);
}
    let segundos = 0;
    let intervalo;

    function iniciarCronometro() {
        if (!intervalo) {
            intervalo = setInterval(() => {
                segundos++;
                atualizarDisplay();
            }, 1000);
        } else {
            console.log("O cronômetro já está em execução.");
        }
    }


    function formatarTempo(tempoEmSegundos) {
        const horas = Math.floor(tempoEmSegundos / 3600);
        const minutos = Math.floor((tempoEmSegundos % 3600) / 60);
        const segundos = tempoEmSegundos % 60;

        
        const formatadoHoras = String(horas).padStart(2, '0');
        const formatadoMinutos = String(minutos).padStart(2, '0');
        const formatadoSegundos = String(segundos).padStart(2, '0');

        return `${formatadoHoras}:${formatadoMinutos}:${formatadoSegundos}`;
    }

    function atualizarDisplay() {
        const elementoCronometro = document.getElementById('timer');
        if (elementoCronometro) {
            elementoCronometro.textContent = formatarTempo(segundos);
        }
    }

    function pausarCronometro() {
        clearInterval(intervalo);
        intervalo = null;
    }

    function reiniciarCronometro() {
        pausarCronometro();
        segundos = 0;
        atualizarDisplay();
        console.log("Cronômetro reiniciado.");
    }