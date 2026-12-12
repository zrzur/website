---
title: "Contribuir a Zrzur: ayuda a construir una alternativa a Discord de código abierto"
summary: Zrzur es de código abierto y lo construyen voluntarios. Cómo contribuir: reporta errores e ideas, traduce, programa, diseña y firma tus commits.
date: 2026-12-12
tags: contribuir al código abierto, alternativa a Discord de código abierto, Zrzur GitHub, traducir Zrzur, AGPL
cover: /blog/contribute-to-zrzur/cover-es.jpg
---
Zrzur es una alternativa a Discord de código abierto, y cualquiera puede ayudar a construirla. No hace falta que programes: un reporte de error claro, una frase mejor en tu idioma o una mirada nueva a un diseño cuentan igual. Este artículo muestra todas las formas de contribuir a Zrzur y lo que conviene saber antes de empezar.

## Código abierto, construido por voluntarios

El código del servidor, de las aplicaciones y de este sitio es público en [GitHub](https://github.com/zrzur). Detrás de Zrzur no hay una empresa ni un equipo a tiempo completo: lo construyen voluntarios junto a su trabajo y sus estudios. Para ti eso significa dos cosas. Tu ayuda cambia las cosas de verdad, y las respuestas y revisiones pueden tardar. Ten paciencia con las personas del otro lado.

## Reporta errores y propón ideas

La forma más rápida de ayudar es contarnos qué ha fallado.

- **En la aplicación:** abre **Ajustes → Comentarios e informes** y elige **Reportar un error**. Allí sigues el estado de tu reporte, y los reportes verificados dan la insignia **Cazador de errores**. Para una idea, elige **Sugiere una función o envía comentarios**: la leen personas, y recibes la respuesta en **Contactar con soporte**.
- **En GitHub:** abre una issue en el repositorio al que pertenece el problema y elige un formulario.
- **Los problemas de seguridad** nunca van en una issue pública. Envía un reporte de seguridad privado desde **Reportar un error**, o sigue la política de seguridad del repositorio.

Un buen reporte dice qué hiciste, qué esperabas y qué pasó en su lugar, en qué dispositivo y en qué versión. Una captura de pantalla ayuda, siempre que no muestre mensajes privados de nadie.

## Traduce Zrzur

Zrzur habla siete idiomas: inglés, árabe, alemán, francés, español, ruso y chino simplificado. El árabe no es un añadido de última hora: cada pantalla se lee de derecha a izquierda, en árabe estándar moderno.

Los textos de la aplicación están en el [repositorio web](https://github.com/zrzur/web) como archivos `.po`, uno por idioma, gestionados con Lingui. El inglés es la fuente. Cada cambio en la aplicación trae sus textos nuevos en inglés, árabe y alemán, y una comprobación automática detiene un cambio cuando falta una línea en árabe o en alemán. En francés, español, ruso y chino es donde más cuenta la ayuda ahora mismo.

Puedes ayudar de dos maneras:

- **Sin código:** si una frase suena mal en tu idioma, dinos cómo debería leerse a través de **Sugiere una función o envía comentarios**.
- **Con una pull request:** edita el archivo `messages.po` de tu idioma y abre una pull request.

## Escribe código

Estos son los repositorios públicos:

- **backend** (Rust): la API, los eventos en tiempo real, los archivos y los medios.
- **web** (Solid.js): la aplicación en el navegador.
- **desktop** (Tauri): la aplicación para Windows, macOS y Linux.
- **sdk-js** (TypeScript): la biblioteca para bots y aplicaciones.
- **self-hosted** (Docker): ejecuta tu propio servidor de Zrzur.
- **website** (Solid.js): el código de este sitio.

Empieza por el README del repositorio y su `CONTRIBUTING.md`. En los repositorios web y backend creas tu rama a partir de `beta` y abres tu pull request hacia `beta`. Un solo tema por pull request, ejecuta la compilación y las pruebas que indica el README, y nunca subas contraseñas, claves, tokens, archivos `.env` ni configuración real. Los repositorios públicos además comparan cada archivo con una lista revisada, para que nada privado se publique por error; el `CONTRIBUTING.md` explica el único comando que necesitas.

## Firma cada commit

Cada commit debe ir firmado con el Developer Certificate of Origin. Basta con una opción:

```
git commit -s -m "Short description of the change"
```

Al firmar confirmas que escribiste el cambio, o que tienes derecho a enviarlo bajo la licencia del repositorio. Git añade una línea `Signed-off-by` con tu nombre.

## La licencia en palabras sencillas

La mayor parte de Zrzur está bajo la **AGPL-3.0**, una licencia de software libre. Puedes usar el código, estudiarlo, cambiarlo y compartirlo. La condición más importante: si cambias Zrzur y lo ofreces como servicio a otras personas, debes ofrecerles el código fuente de tu versión modificada. Así Zrzur y cada copia suya siguen abiertos. Zrzur se basa en Stoat (antes Revolt), y sus avisos de copyright y créditos se mantienen. La biblioteca para bots, `@zrzur/sdk`, está bajo la licencia MIT. Todo lo que aportes se publica bajo la licencia del repositorio al que contribuyes.

## Diseño, documentación y pruebas

El código es solo una parte del trabajo. Diseñadores, testers y redactores también son bienvenidos.

- **Diseño:** Zrzur tiene un estilo plano y tranquilo. Las ideas que pulen lo que ya existe valen más que un diseño totalmente nuevo.
- **Documentación:** cada repositorio tiene un README, y el SDK tiene una guía completa. Si algo te confundió, una pequeña corrección en la documentación ayuda a la siguiente persona.
- **Pruebas:** prueba las versiones nuevas en tus dispositivos y reporta lo que se rompa, sobre todo en árabe y en el móvil.
- **Autoalojamiento:** ejecuta Zrzur en tu propio servidor y cuéntanos lo que aprendas. La [guía de autoalojamiento](/es/blog/self-host-zrzur) explica cómo.
- **Bots:** crea un bot y compártelo con otras comunidades. Empieza por [tu primer bot de Zrzur](/es/blog/build-a-zrzur-bot).

## Algunas reglas básicas

Los repositorios siguen un código de conducta: sé amable y presupón buena fe. Reporta los problemas de Zrzur a Zrzur, no al equipo de Stoat. Y por favor no presiones a los voluntarios cuando una respuesta tarda; las preguntas respetuosas siempre son bienvenidas.

## ¿Y ahora qué?

Elige algo pequeño y empieza: [abre Zrzur](https://app.zrzur.com) y reporta el primer error que encuentres, o explora [el código en GitHub](https://github.com/zrzur). Lee [quién mantiene Zrzur en marcha](/es/blog/support-zrzur) para ver qué más ayuda, y [qué es Zrzur](/es/blog/what-is-zrzur) si eres nuevo. La [página de apoyo](/es/support) y la [página para desarrolladores](/es/developers) tienen más.
