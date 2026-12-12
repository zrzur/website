---
title: "Privacidad y seguridad en Zrzur: una app de chat cifrado, explicada"
summary: Cómo proteger tu cuenta y tus chats privados en Zrzur, una app de chat cifrado: mensajes directos cifrados de extremo a extremo, llaves de acceso, verificación en dos pasos y bloqueo.
date: 2026-12-12
tags: app de chat cifrado, cifrado de extremo a extremo, mensajería privada, seguridad de la cuenta, privacidad en Zrzur
cover: /blog/zrzur-privacy-security/cover-es.jpg
---
Zrzur es una app de chat para amigos y comunidades y, desde la versión 26.5, también una app de chat cifrado para tus conversaciones privadas. Esta guía repasa cada ajuste que protege tu cuenta y tus chats: qué hace, dónde está y, igual de importante, qué no protege.

## Chat cifrado: mensajes directos y chats de grupo cifrados de extremo a extremo

Los mensajes directos y los chats de grupo pueden estar **cifrados de extremo a extremo**. Solo las personas del chat pueden leerlos, en los dispositivos que han desbloqueado. Los servidores de Zrzur solo guardan datos que no pueden leer. El cifrado usa **MLS**, un estándar abierto de cifrado para grupos.

Para activarlo, abre **Ajustes → Mi cuenta → Cifrado** y pulsa **Activar el cifrado**. Después:

- Recibes **12 palabras de recuperación**. Escríbelas en orden y guárdalas en un lugar seguro. Con ellas desbloqueas tus chats cifrados en un dispositivo nuevo. Quien las tenga puede leer tus mensajes cifrados, así que no las compartas nunca.
- También puedes **añadir una llave de acceso** (passkey) para desbloquear con tu huella, tu cara o una llave de seguridad en lugar de escribir las palabras.
- A partir de ahí, los mensajes directos y grupos nuevos con personas que también lo activaron van cifrados. Una línea en el chat lo indica: **Los mensajes aquí están cifrados de extremo a extremo.**

Tus chats cifrados solo se abren en los dispositivos que desbloqueas. Las claves se quedan en la memoria de la pestaña, y el cifrado se bloquea solo tras 30 minutos sin uso, al cerrar sesión o al cerrar la pestaña. También puedes pulsar **Bloquear ahora**.

Si pierdes tus palabras de recuperación y tus llaves de acceso, puedes **empezar de nuevo** con claves nuevas, pero los mensajes cifrados de antes ya no podrá leerlos nadie. Ni siquiera Zrzur puede recuperarlos. Es el precio de un cifrado de verdad, así que guarda bien tus palabras.

## Lo que el cifrado no cubre

Preferimos ser claros antes que impresionantes:

- **Los canales de los servidores no están cifrados de extremo a extremo.** Los moderadores de una comunidad tienen que poder leer sus propios canales.
- **Quién habla con quién, y cuándo, sigue siendo visible para el servidor.** El cifrado oculta lo que dices, no el hecho de que hablas.
- Protege los mensajes por el camino y en nuestros servidores. No protege un dispositivo que otra persona ha desbloqueado ni una captura de pantalla.

## Llamadas cifradas y cifrado en reposo

Las llamadas en los mensajes directos también pueden estar cifradas de extremo a extremo. Es algo nuevo y aún lo estamos probando en más navegadores y apps. Funciona en una versión reciente de Chrome, Edge, Firefox o Safari, o en la [app de escritorio](/es/download). Si alguien en la llamada no está cifrado, la llamada te lo indica.

Aparte de tus chats, Zrzur guarda **las direcciones de correo y los archivos subidos cifrados** en sus servidores. Una copia de la base de datos por sí sola no los revela. Todo lo que viaja entre tu dispositivo y nuestros servidores también va cifrado en tránsito. Dónde están los servidores y cuánto tiempo guardamos los datos lo explicamos en nuestro artículo sobre el [chat alojado en la UE](/es/blog/private-chat-eu).

## Protege tu cuenta: llaves de acceso, verificación en dos pasos y dispositivos

Abre **Ajustes → Mi cuenta → Cuenta** y mira en **Seguridad**:

- **Llaves de acceso:** inicia sesión con la huella, la cara o el PIN de tu dispositivo en lugar de tu contraseña.
- **Aplicación de autenticación:** inicio de sesión en dos pasos con un código de una app en tu móvil.
- **Códigos de recuperación:** códigos de un solo uso para cuando no puedas usar tu app de autenticación. Guárdalos sin conexión.

Luego abre la pestaña **Dispositivos**, justo al lado. Ahí aparece cada dispositivo con tu cuenta abierta, con cuándo se creó la sesión y cuándo se usó por última vez. Cierra la sesión de cualquier dispositivo que no reconozcas, o pulsa **Cerrar otras sesiones** para salir de todas partes menos de aquí.

Si alguien cambia tu correo o tu contraseña, el correo que te enviamos trae un enlace **«No he sido yo»** que deshace el cambio.

## Decide quién puede contactarte

En **Ajustes → Privacidad y seguridad → Privacidad** decides quién pasa:

- **Mensajes directos:** de todos, de amigos y miembros de servidores, o solo de amigos.
- **Solicitudes de mensajes:** los primeros mensajes de quien no es tu amigo esperan tu visto bueno.
- **Solicitudes de amistad:** limítalas a miembros de servidores y grupos, o desactívalas.
- **Cuenta privada:** solo tus amigos ven tu perfil, tus insignias, tu aspecto, tu estado en línea y tu actividad. Los demás solo ven tu nombre y tu foto.

Las solicitudes de cuentas que parecen hacer envíos masivos van a **Solicitudes de spam**. No te notifican, y puedes aceptar una para moverla a tus conversaciones. Una cuenta que envía demasiadas solicitudes de mensaje o de amistad en poco tiempo ve sus nuevas solicitudes en pausa durante un rato, así que una sola cuenta no puede inundar a cientos de personas.

## Difumina el contenido sensible

En **Contenido sensible**, en la misma página, elige **Mostrar**, **Difuminar** u **Ocultar** para las imágenes que podrían ser sexuales, por separado para los mensajes directos de amigos, los mensajes directos de otras personas y los servidores. Es tu dispositivo el que revisa las imágenes y tapa las que podrían ser sexuales. No se envía nada a ningún sitio. Para menores de 18 años, las imágenes marcadas siempre se difuminan u ocultan.

## Ignorar, bloquear y reportar

- **Ignora** a alguien cuando quieras calma sin montar una escena. No recibes notificaciones, menciones ni llamadas de esa persona, y sus mensajes quedan plegados. No se le avisa y puede seguir escribiéndote.
- **Bloquea** a alguien cuando quieras que desaparezca. Las personas bloqueadas no pueden escribirte ni enviarte solicitudes.
- **Reporta** un mensaje o un usuario desde su menú con **Reportar mensaje** o **Reportar usuario**. El contenido ilegal también puedes enviárnoslo con el [formulario de denuncia](/es/report).

A quien ignoras o bloqueas lo gestionas en las pestañas **Ignorados** y **Bloqueado** de **Privacidad y seguridad**, y sigues tus reportes en **Ajustes → Comentarios e informes → Denuncias y situación**.

## La lista de cinco minutos

1. Añade una llave de acceso o una app de autenticación.
2. Activa el cifrado y apunta tus 12 palabras de recuperación.
3. Revisa **Dispositivos** y cierra lo que no reconozcas.
4. Elige quién puede escribirte y activa las solicitudes de mensajes.
5. Ajusta el contenido sensible.

## ¿Y ahora qué?

[Abre Zrzur](https://app.zrzur.com) y repasa la lista, o descarga la [app de escritorio](/es/download). Para ver todo lo que llegó con estas funciones, lee [las novedades de Zrzur 26.5](/es/blog/zrzur-26-5). Si llevas un servidor, [mantén tu servidor seguro](/es/blog/moderate-your-server) explica AutoMod, los roles y las incursiones. Y nuestra [política de privacidad](/es/legal/privacy) dice exactamente qué guardamos y durante cuánto tiempo.
