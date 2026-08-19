// 💡 REEMPLAZA ESTA IP por la que te muestre el Monitor Serie de Arduino
const ESP32_IP = 'http://192.168.1.15'; 

const statusBadge = document.getElementById('status-badge');
const valVoltaje = document.getElementById('val-voltaje');
const valAngulo = document.getElementById('val-angulo');
const valBateria = document.getElementById('val-bateria');
const barBateria = document.getElementById('bar-bateria');
const mascotText = document.getElementById('mascot-text');

function solicitarDatos() {
    fetch(`${ESP32_IP}/api/datos`)
        .then(response => {
            if (!response.ok) throw new Error('Error en el tráfico de red');
            return response.json();
        })
        .then(data => {
            // Actualización de UI cuando conecta de forma remota
            statusBadge.textContent = "Conectado";
            statusBadge.className = "badge connected";
            
            valVoltaje.textContent = data.voltaje.toFixed(2);
            valAngulo.textContent = data.angulo;
            valBateria.textContent = data.bateria;
            barBateria.style.width = `${data.bateria}%`;
            mascotText.textContent = data.dialogo;
        })
        .catch(error => {
            // Reversión a estado offline si se apaga el ESP32
            statusBadge.textContent = "Desconectado";
            statusBadge.className = "badge disconnected";
            valVoltaje.textContent = "0.00";
            valAngulo.textContent = "0";
            valBateria.textContent = "0";
            barBateria.style.width = "0%";
            mascotText.textContent = "Buscando la señal del Girasol Solar...";
            console.warn('Servidor ESP32 no disponible en este momento:', error);
        });
}

// Escaneo continuo cada 2 segundos
setInterval(solicitarDatos, 2000);

// Petición inicial inmediata al abrir el navegador
solicitarDatos();