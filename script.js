function actualizarCuentaRegresiva() {
    const fechaObjetivo = new Date("December 24, 2025 00:00:00").getTime();

    const ahora = new Date().getTime();

    const diferencia = fechaObjetivo - ahora;

    const segundosEnMs = 1000;
    const minutosEnMs = segundosEnMs * 60;
    const horasEnMs = minutosEnMs * 60;
    const diasEnMs = horasEnMs * 24;

    const dias = Math.floor(diferencia / diasEnMs);
    const horas = Math.floor((diferencia % diasEnMs) / horasEnMs);
    const minutos = Math.floor((diferencia % horasEnMs) / minutosEnMs);
    const segundos = Math.floor((diferencia % minutosEnMs) / segundosEnMs);

    const formatoDosDigitos = (numero) => numero < 10 ? '0' + numero : numero;

    document.getElementById('dias').textContent = formatoDosDigitos(dias);
    document.getElementById('horas').textContent = formatoDosDigitos(horas);
    document.getElementById('minutos').textContent = formatoDosDigitos(minutos);
    document.getElementById('segundos').textContent = formatoDosDigitos(segundos);

    if (diferencia < 0) {
        clearInterval(intervalo);
        document.getElementById('countdown-timer').innerHTML = "¡FELIZ NAVIDAD!";
    }
}

actualizarCuentaRegresiva();

const intervalo = setInterval(actualizarCuentaRegresiva, 1000);