PROYECTO: Formulario de Inscripcion a Talleres Comunitarios

Descripcion
Este proyecto es una pagina web sencilla hecha con HTML, CSS y JavaScript.
Su objetivo es permitir que una persona se inscriba en un taller comunitario
mediante un formulario visualmente agradable y facil de usar.

El sitio incluye una tarjeta centrada, estilos modernos y una animacion de
chispas en el fondo para darle un aspecto mas dinamico.

Archivos del proyecto
- index.html: estructura principal del formulario.
- estilos.css: estilos visuales, diseno responsive y colores.
- script.js: validacion basica del formulario y animacion de chispas.

Funcionalidades
- Formulario de inscripcion con campos para:
  - Nombre completo
  - Correo electronico
  - Edad
  - Telefono de contacto
  - Seleccion de taller
  - Mensaje opcional
- Mensaje de estado al enviar el formulario.
- Fondo animado con particulas/chispas.
- Diseno adaptable para pantallas pequenas y grandes.

Validacion actual
En la version actual, el archivo `script.js` realiza una validacion basica:
- Verifica que el nombre no este vacio.
- Verifica que el correo no este vacio.

Si alguno de esos campos falta, se muestra el mensaje:
`Completa los campos`

Si ambos estan completos, se muestra:
`Enviado correctamente`

Como usarlo
1. Descomprime o abre la carpeta del proyecto.
2. Abre `index.html` en Visual Studio Code o en tu navegador.
3. Completa el formulario.
4. Presiona el boton de enviar.
5. Observa el mensaje de validacion y la animacion del fondo.

Requisitos
- Un navegador web moderno.
- No necesita instalaciones adicionales ni servidores externos.

Notas tecnicas
- El diseno usa CSS con gradientes y tarjetas centradas.
- La animacion del fondo se genera con `<canvas>` y `requestAnimationFrame`.
- El formulario evita el envio real con `preventDefault()` para mostrar validaciones en pantalla.

Posibles mejoras
- Agregar validaciones mas completas para edad, telefono y taller.
- Mostrar un resumen de los datos enviados.
- Guardar la informacion del formulario en una base de datos o archivo.
- Agregar accesibilidad extra para lectores de pantalla.
