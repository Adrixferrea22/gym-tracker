# Gym Tracker — primera versión

## Incluye
- Dashboard con peso actual y resumen de entrenamientos.
- Rutinas predefinidas PUSH A, PUSH B, PULL A, PULL B y LEGS.
- Registro de series, peso utilizado y repeticiones.
- Registro e historial de peso corporal con gráfica.
- Historial de entrenamientos.
- Copia de seguridad JSON.
- Almacenamiento local y caché offline.

## Importante
Los ejercicios y cargas precargados son una base parcial basada en registros conocidos. PULL A y LEGS no están completos. Revisa y completa las rutinas antes de confiar en ellas. Los datos se guardan en el almacenamiento local del navegador del dispositivo.

## Cómo probar en Windows
Abre una terminal en esta carpeta y ejecuta:
`python -m http.server 8000`
Después abre `http://localhost:8000` en tu navegador.

## Cómo instalar en iPhone
La PWA debe servirse desde una dirección HTTPS pública para que Safari permita instalarla y activar el service worker.
1. Publica el contenido de esta carpeta en un hosting estático HTTPS (por ejemplo, GitHub Pages).
2. Abre la URL publicada en Safari en el iPhone.
3. Pulsa Compartir → Añadir a pantalla de inicio.
4. Abre Gym Tracker desde el icono.

## Datos
Los datos permanecen en el almacenamiento local del navegador. Usa el botón de exportación para guardar una copia JSON. Borrar los datos del sitio o cambiar de navegador/dispositivo puede eliminar o dejar inaccesibles los registros.
