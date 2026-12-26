# SQ3R Estudio

App web para estudiar con el método SQ3R: preguntas y respuestas, recitar, y repaso espaciado.
Funciona sin conexión después de la primera visita y sincroniza entre dispositivos cuando hay internet.

- `index.html`: toda la app.
- `sw.js`: guarda la app en el dispositivo para abrirla sin internet.
- `config.js`: datos públicos de la nube (Firebase). Vacío = solo guarda en el dispositivo.
- `database.rules.json`: reglas de la Realtime Database; cada cuenta solo lee y escribe lo suyo.
