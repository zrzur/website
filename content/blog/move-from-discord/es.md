---
title: "Pasar de Discord a Zrzur: muda el servidor de tu comunidad"
summary: Cómo pasar de Discord a Zrzur: copia canales, categorías y roles desde una plantilla de servidor de Discord, invita a tus miembros, prepara bots y sigue una lista sencilla.
date: 2026-12-12
tags: pasar de Discord, alternativa a Discord, plantilla de servidor de Discord, migrar servidor de Discord, de Discord a Zrzur
cover: /blog/move-from-discord/cover-es.jpg
---
Mudar una comunidad de Discord a otra app suena a semanas de trabajo. Con Zrzur suele bastar una tarde: copias la estructura de tu servidor desde una plantilla de servidor de Discord, invitas a tu gente con un solo enlace y preparas el resto paso a paso. Esta guía explica cómo pasar de Discord a Zrzur, qué se traslada, qué se queda atrás y qué revisar antes de abrir las puertas.

Zrzur es un proyecto independiente y no está afiliado a Discord.

## Lo que sigue siendo familiar

Tus miembros no tendrán que aprender una app nueva. Zrzur funciona como ya conocen:

- **Servidores** con **categorías** y **canales**: de texto, de voz, foros e hilos.
- **Roles y permisos** para todo el servidor o para un solo canal.
- **Canales de voz** a los que entras cuando quieras, **pantalla compartida** y **canales escenario**.
- El formato de mensajes que la gente conoce de Discord, además de Markdown, con emojis, reacciones y respuestas.

Explicamos por qué mantuvimos esta disposición en [por qué Zrzur se parece a Discord](/es/blog/why-it-looks-familiar).

## Copia los canales y roles de tu servidor desde Discord

No hace falta reconstruir tu servidor a mano. Discord puede convertir la estructura de un servidor en una **plantilla de servidor**, y Zrzur sabe leerla.

**En Discord:**

1. Abre **Server Settings** y luego **Server Templates**.
2. Ponle un nombre a la plantilla y pulsa **Generate Template**.
3. Copia el enlace de la plantilla.

**En Zrzur:**

1. [Abre Zrzur](https://app.zrzur.com) y pulsa el botón de más en la lista de servidores para crear uno.
2. En **O empieza con una plantilla**, elige **Copiar la configuración de un servidor**.
3. Pega el enlace de la plantilla y pulsa **Leer la plantilla**. Si el enlace no se puede leer, elige **¿No tienes enlace? Pega el texto de la plantilla** y sigue las breves instrucciones.
4. Zrzur te muestra lo que va a construir: el número de categorías, canales y roles, cada canal bajo su categoría y los roles, del más alto al más bajo. En este punto todavía no existe nada.
5. Añade un icono y un nombre, acepta las normas para dueños de servidores y pulsa **Crear el servidor**.

**Zrzur nunca te pide tu contraseña de Discord**, y en tu servidor de Discord no cambia nada. Copia solo un servidor que gestiones o que tengas permiso para copiar.

## Qué se traslada y qué se queda atrás

**Se traslada:** categorías, canales, roles, sus colores y los permisos que tienen equivalente en Zrzur.

**Se queda atrás:** mensajes, miembros, bots, archivos y mensajes fijados. Tampoco se trasladan los ajustes de calidad de voz, el canal AFK ni la imagen del servidor. Una plantilla no lleva emojis, así que añades los tuyos cuando el servidor esté creado.

Antes de crear, la lista **No se traslada** te dice exactamente qué se dejó fuera, por ejemplo canales de un tipo que Zrzur no puede crear, permisos configurados para miembros concretos o nombres demasiado largos. Los canales con restricción de edad siguen restringidos y siguen las normas de edad de Zrzur.

Después de crear el servidor, **Trae tus emojis** te deja añadirlos desde tu ordenador. Guarda las imágenes de los emojis de tu servidor desde Discord y luego elige los archivos en Zrzur. El nombre de cada archivo se convierte en el nombre del emoji. Un servidor puede tener hasta 250 emojis.

## Revisa los roles y permisos

Zrzur hace coincidir los permisos lo mejor que puede. Revísalos antes de invitar a la gente. Hay dos cosas que mirar:

- **El control se retiene.** Gestionar el servidor, sus roles y sus permisos no se copia. Los roles que lo tenían aparecen con **Control retenido**, y lo activas tú en **Ajustes del servidor → Roles**.
- **Los roles empiezan vacíos.** Nadie tiene un rol hasta que la gente se une, así que repártelos en **Ajustes del servidor** cuando lleguen tus miembros. Un rol que pertenecía a un bot de Discord se puede quitar ahí.

Un servidor de Zrzur admite hasta 500 canales y 250 roles. Si tu plantilla tiene más, la vista previa te dice qué se dejó fuera.

## Invita a tus miembros

Cuando el servidor está listo, Zrzur te da un **enlace de invitación** y **un mensaje para tu antigua comunidad** que puedes editar. Zrzur no publica nada en ningún sitio: copias el mensaje y lo publicas tú donde tu comunidad lee hoy.

Los enlaces de invitación funcionan en cualquier navegador, así que nadie tiene que instalar nada. Abren el enlace, eligen un nombre y ya están en el servidor; confirman su correo después. Quien quiera la app la encuentra en la [página de descargas](/es/download).

No tienes que mudar a todo el mundo de golpe. Muchas comunidades empiezan con un canal o una llamada de voz semanal y crecen desde ahí.

## Bots: qué hay y qué hacer

Tus bots de Discord se quedan atrás, porque están hechos para Discord. En Zrzur tienes tres opciones:

- **Encontrar un bot** en **Descubrir**, que reúne servidores y bots públicos. Un bot verificado lleva una etiqueta clara.
- **Usar webhooks** para que otro servicio publique en un canal.
- **Crear el tuyo** con **@zrzur/sdk**. Su API de bots sigue a discord.js, así que si ya escribiste un bot para Discord, casi todo lo que sabes te sirve: comandos de barra, botones, menús y formularios. Empieza por [crea tu primer bot de Zrzur](/es/blog/build-a-zrzur-bot) o la [página para desarrolladores](/es/developers).

## Qué cambia en Zrzur

- **Código abierto** con licencia AGPL: [el código está en GitHub](https://github.com/zrzur).
- **Alojado en la UE**, sin publicidad basada en perfiles.
- **Siete idiomas**, con el árabe desde la base y una lectura de derecha a izquierda bien hecha.
- **Herramientas para comunidades incluidas:** sala de espera, preguntas de bienvenida que dan roles, eventos, AutoMod, torneos y equipos.
- **Mensajes directos y chats de grupo cifrados de extremo a extremo** para quien lo active. Los canales de los servidores no están cifrados de extremo a extremo, para que tus moderadores puedan seguir leyéndolos. Más en [privacidad y seguridad en Zrzur](/es/blog/zrzur-privacy-security).

## Lista práctica para pasar de Discord

1. Crea una plantilla de servidor en Discord y copia su enlace.
2. En Zrzur, elige **Copiar la configuración de un servidor**, pega el enlace y lee la vista previa.
3. Crea el servidor y revisa los permisos de cada rol.
4. Activa tú mismo el control para tus roles de administración.
5. Trae tus emojis.
6. Prepara la sala de espera, las normas, las preguntas de bienvenida y AutoMod.
7. Añade o crea los bots que necesites.
8. Publica tu enlace de invitación y tu mensaje para tu antigua comunidad.
9. Reparte los roles a medida que llegue la gente.

## ¿Y ahora qué?

[Abre Zrzur](https://app.zrzur.com) y copia la configuración de tu servidor. Después lee [cómo montar un servidor de comunidad](/es/blog/set-up-community-server) para la sala de espera y las preguntas de bienvenida, y [mantén tu servidor seguro](/es/blog/moderate-your-server) antes de que llegue la primera ola de miembros. ¿Aún lo estás pensando? Mira [Zrzur como alternativa a Discord](/es/blog/discord-alternative) o todas las [funciones](/es/features).
