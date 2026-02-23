async function initMic() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const audioContext = new AudioContext();
    const source = audioContext.createMediaStreamSource(stream);
    const analyser = audioContext.createAnalyser();
    source.connect(analyser);

    const dataArray = new Uint8Array(analyser.fftSize);
    
    function detectBlow() {
      analyser.getByteTimeDomainData(dataArray);
      // Calculamos volumen aproximado
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) {
        sum += Math.abs(dataArray[i] - 128);
      }
      const volume = sum / dataArray.length;

      if (volume > 60) { // umbral de soplido
        blowCandles();
      }

      requestAnimationFrame(detectBlow);
    }

    detectBlow();
  } catch (err) {
    alert("No se pudo acceder al micrófono 😢");
    console.error(err);
  }
}

function blowCandles() {
  const candles = document.querySelectorAll('.candle');
  candles.forEach(candle => {
    const flame = candle.querySelector('.flame');
    if (flame) flame.style.display = 'none';

    const smoke = document.createElement('div');
    smoke.classList.add('smoke');
    candle.appendChild(smoke);

    setTimeout(() => {
      smoke.remove();
    }, 2000);
  });
  alert("✨ ¡Las velas se apagaron con tu soplido! 🎉");
}

// Iniciar micrófono al cargar la página
window.onload = initMic;