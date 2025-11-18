// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Watching the video that you sent me", time: 1 },
  { text: "The one where you're showering with wet hair dripping", time: 9 },
  { text: "You know that I'm obsessed with your body", time: 19 },
  { text: "But it's the way you smile that does it for me", time: 28 },
  { text: "It's so sweet, knowing that you love me", time: 38 },
  { text: "Though we don't need to say it to each other, sweet", time: 49 },
  { text: "Knowing that I love you, and running my fingers through your hair", time: 58},
  { text: "It's so sweet", time: 68 },
  { text: "Watching the video where you're lying", time: 73 },
  { text: "In your red lingerie ten times nightly", time: 83 },
  { text: "You know I think your skin's the perfect color", time: 93 },
  { text: "But it's always your eyes that pull me under", time: 104 },
  { text: "It's so sweet knowing that you love me", time: 114 },
  { text: "Though we don't need to say it to each other, sweet", time: 124 },
  { text: "Knowing that I love you, and running my fingers through your hair", time: 134 },
  { text: "It's so sweet", time: 144 },
  { text: "And I would gladly break it", time1: 168 },
  { text: "I would gladly break my heart for you", time: 171 },
  { text: "And I would gladly break it", time1: 188 },
  { text: "I would gladly break my heart for you", time1: 181 },
  { text: "And I would gladly break it", time1: 188 },
  { text: "I would gladly break my heart for you", time1: 191 },
  { text: "And I would gladly break it", time1: 198 },
  { text: "I would gladly break my heart for you", time1: 201 },
  { text: "It's so sweet knowing that you love me", time1: 207 },
  { text: "Though we don't need to say it to each other, sweet", time1: 217 },
  { text: "Knowing that I love you, and running my fingers through your hair", time1: 227 },
  { text: "It's so sweet", time1: 236 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 9
  );

  function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time1 >= line.time1 && time1 < line.time1 + 3
  );
}
  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);