# SQ3R Estudio

App web para estudiar por reaprendizaje sucesivo: lees una vez, lo conviertes en preguntas, contestas de memoria hasta
acertar una vez y repasas en fechas fijas. Funciona sin conexión después de la primera visita y sincroniza entre
dispositivos cuando hay internet.

- **Hoy**: qué toca, en orden (primero repasos, luego tema nuevo o casos).
- **Semana**: reparte los temas nuevos según tus guardias y exámenes.
- **Temas**: por aprender y para repasar. Cada tema se repasa «para la vida» (días 1, 7, 21, 60 y cada 2 o 3 meses) o «para un examen» (según su fecha).
- **Casos**: reflexión estructurada en seis pasos.
- **Guía**: cómo usar la app.
- **Claude**: la app arma la petición con las reglas del método, la persona la pega en su cuenta de Claude y la respuesta se acomoda sola. No usa claves ni servidores.

Archivos:

- `index.html`: toda la app.
- `sw.js`: guarda la app en el dispositivo para abrirla sin internet. Al publicar cambios hay que subir el número de `CACHE`.
- `config.js`: datos públicos de la nube (Firebase). Vacío = solo guarda en el dispositivo.
- `database.rules.json`: reglas de la Realtime Database; cada cuenta solo lee y escribe lo suyo.
