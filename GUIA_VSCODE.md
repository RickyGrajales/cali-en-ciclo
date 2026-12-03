# Cali en ciclo · guía para VS Code

Este ZIP contiene el código fuente de la versión publicada del blog del Equipo 8 (B141A), con las cinco entradas, la ilustración de portada, el gráfico del Word y el formulario de aportes. El código corresponde al commit `9586a531bb1c1acd635e251d8adb29cd3eff2bec`. Esta guía acompaña la copia descargable.

## 1. Abrir el proyecto

1. Extrae el ZIP en una carpeta de proyectos. Puedes usar `C:\Projects` en Windows o `~/Projects` en Fedora.
2. En VS Code selecciona **Archivo → Abrir carpeta** y elige **cali-en-ciclo**. En el explorador de VS Code deben aparecer `package.json`, `package-lock.json`, `app` y `public` juntos.
3. Selecciona **Terminal → Nueva terminal**. En Windows puedes elegir **Command Prompt / Símbolo del sistema** desde el menú junto al botón **+** del panel de terminal. En Fedora usa la terminal habitual.
4. Comprueba las herramientas instaladas.

~~~sh
node -v
npm -v
~~~

Puedes usar Node.js 24 con npm. Si ya tienes Node 22.19 en ese equipo, cumple el mínimo declarado de Node 22.13. Si falta Node.js, instala Node 24 con npm desde [nodejs.org](https://nodejs.org/es/download) y abre una terminal nueva. El proyecto usa React, TypeScript y vinext con Vite. Los comentarios usan una base D1 simulada en tu equipo.

## 2. Preparar la primera ejecución

Ejecuta cada comando por separado, desde la carpeta donde se encuentra `package.json`, y espera a que termine antes de continuar.

**Instalar las dependencias** según las versiones del archivo de bloqueo.

~~~sh
npm run install:ci
~~~

**Compilar el proyecto** para generar `dist/server/wrangler.json`, que describe la base local.

~~~sh
npm run build
~~~

**Crear la tabla de aportes** en la base de desarrollo. Copia la línea completa. Se ejecuta una vez por copia nueva del proyecto con la base vacía.

~~~sh
npx wrangler d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_flawless_zemo.sql
~~~

El resultado debe indicar que los comandos SQL se ejecutaron correctamente. Los datos de prueba se guardan en `.wrangler/state/` dentro de la carpeta del proyecto. La publicación en línea tiene su propia base.

## 3. Iniciar el blog y hacer una prueba

~~~sh
npm run dev
~~~

Abre la dirección **Local** que muestre la terminal, normalmente **http://localhost:5173**. Mantén la terminal abierta mientras editas. Abre **Ver resultados** y comprueba que aparece el gráfico del Word.

Para comprobar la base, entra en **Participar**, escribe un comentario de prueba y pulsa **Publicar aporte**. Recarga la página y comprueba que sigue en **Aportes de lectores**. Ese comentario pertenece a tu copia local.

## 4. Qué archivo editar

| Quieres cambiar… | Abre en VS Code |
|---|---|
| La portada, la presentación del equipo o los bloques de la página de inicio | `app/page.tsx` |
| Los nombres de autores, títulos, introducciones, reflexiones o referencias | `app/research.ts` |
| El desarrollo, las evidencias, tablas y conclusiones de cada entrada | `app/body-content.tsx` |
| La plantilla común que muestra una entrada | `app/bitacora/[slug]/page.tsx` |
| El encabezado, la navegación o el pie de página | `app/layout.tsx` |
| Los colores, la tipografía, los espacios y el diseño para celular | `app/globals.css` |
| La ilustración y el gráfico original | `public/cali-en-ciclo.webp` y `public/grafico-del-equipo.png` |
| El formulario de participación | `app/conversation.tsx` |
| Cómo se guardan y consultan los comentarios | `app/api/aportes/route.ts` |

**Primer cambio de prueba.** Abre `app/page.tsx`, busca «Seguimos la pista», modifica esa frase y guarda con **Ctrl + S**. Comprueba el cambio en la portada local.

**Cuando hagan la visita de campo.** Abre `app/body-content.tsx`, busca `case "calle-25"` y luego «Observación local pendiente». Allí puedes incorporar fecha, duración, notas y hallazgos reales. Para agregar una fotografía autorizada, guárdala en `public/` y utiliza una ruta como `/observacion-calle-25.jpg` en la entrada.

## 5. Continuar otro día

Detén el servidor con **Ctrl + C**. En la próxima sesión abre la misma carpeta en VS Code, abre su terminal y ejecuta `npm run dev`. Conserva `.wrangler/state/` para mantener los aportes locales. Guarda tus cambios en archivos de `app/` o `public/`. La carpeta `dist/` se regenera al compilar.

Editar en VS Code modifica tu copia local. Para actualizar el blog que recibe la profesora se necesita publicar la nueva versión.

## Si algo falla

- **npm no encuentra package.json.** En VS Code abre la carpeta interior que contiene ese archivo.
- **PowerShell impide ejecutar npm.ps1 o npx.ps1.** Usa el perfil **Command Prompt / Símbolo del sistema** en la terminal de VS Code.
- **El formulario indica que no puede cargar los aportes.** Si es una copia nueva, comprueba que el comando SQL del paso 2 terminó correctamente y reinicia el servidor.
- **El comando SQL indica que la tabla contributions ya existe.** Si ya completaste el paso anteriormente, inicia el servidor y prueba el formulario. Tus comentarios se conservan.
- **El puerto 5173 ya está ocupado.** Usa la URL que muestre la terminal. Si necesitas elegir otro puerto, ejecuta `npm run dev -- --port 5174`.
