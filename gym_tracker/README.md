# Gym Tracker 2.0

Aplicación web progresiva (PWA) personal para iPhone.

## Funciones
- Dashboard con resumen de entrenamientos, series, volumen y peso corporal.
- Rutinas PUSH A, PUSH B, PULL A, PULL B y LEGS editables.
- Registro de ejercicios, series, cargas y repeticiones.
- Precarga de los datos de la última sesión de cada rutina.
- Historial consultable por rutina y detalle de cada sesión.
- Seguimiento del peso corporal con gráfica e historial.
- Récords personales por ejercicio y progresión de cargas.
- Estadísticas globales, volumen por rutina y frecuencia.
- Exportación e importación de copias JSON.
- Almacenamiento local y caché para uso offline.

## Instalación / publicación
Sube el contenido de esta carpeta a la raíz del repositorio GitHub Pages existente, reemplazando `index.html`, `app.js`, `styles.css`, `manifest.webmanifest`, `sw.js` e iconos. Mantén activado GitHub Pages desde `main` y `/ (root)`.

URL esperada: https://adrixferrea22.github.io/gym-tracker/

En iPhone: abre la URL con Safari → Compartir → Añadir a pantalla de inicio.

## Datos y privacidad
Los datos de entrenamiento se guardan en localStorage del navegador/dispositivo. El repositorio público solo contiene el código y los archivos de la app; no contiene tus registros. Exporta copias JSON periódicamente. Borrar los datos del sitio o cambiar de navegador/dispositivo puede hacer que los registros locales no estén disponibles. La importación combina registros por ID.

## Rutinas precargadas
Se han precargado únicamente ejercicios y cargas de registros conocidos. PULL A está incompleta y LEGS está vacía para que puedas completarlas desde Editar, sin inventar ejercicios.


## Registros personales precargados
Se incluyen las cinco últimas sesiones facilitadas por el usuario, con fechas, ejercicios, cargas y repeticiones exactas. Los registros individuales cuya fecha se indicó entre paréntesis se conservan como notas. La migración de instalaciones existentes añade estas sesiones con identificadores fijos para evitar duplicados y no sobrescribe rutinas personalizadas.
