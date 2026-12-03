# Fundamentos de JavaScript — proyecto para VS Code

Este proyecto contiene los 21 ejercicios, sus tests automatizados y plantillas JavaScript para que implementes las soluciones.

## Requisitos
- Node.js 18 o superior
- Visual Studio Code

## Empezar
1. Descomprime esta carpeta.
2. En VS Code, elige **Archivo → Abrir carpeta** y selecciona `fundamentos-js-vscode`.
3. Abre el terminal integrado (**Terminal → Nuevo terminal**).
4. Ejecuta:

```bash
npm install
npm test
```

Los tests aparecerán inicialmente en rojo porque las funciones contienen `TODO`. Eso es intencionado: debes completar las funciones de `js/ejercicio-NN.js` sin cambiar los tests.

## Flujo para corregir cada ejercicio
1. Lee el enunciado en `EJERCICIOS.md`.
2. Abre el archivo correspondiente dentro de `js/`.
3. Sustituye `throw new Error('TODO: implementar (TDD)')` por tu solución.
4. Ejecuta solo el test del ejercicio, por ejemplo:

```bash
npx jest tests/ejercicio-07/ejercicio-07.test.js
```

5. Cuando pase, ejecuta `npm test` para comprobar el conjunto completo.

## Comandos
- `npm test` — todos los tests.
- `npm run test:watch` — repite los tests automáticamente al guardar.
- `npm run lint` — revisión básica de estilo.
- `npm run format` — formatea los archivos.

## Importante
- No edites los archivos de `tests/`: son el corrector automático.
- Implementa las funciones con los nombres y parámetros indicados en los comentarios y en los tests.
- El archivo `.vscode/tasks.json` incluye tareas para ejecutar instalación y tests desde VS Code.
