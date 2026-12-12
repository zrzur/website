---
title: Chat alojado en la UE: qué guarda Zrzur y durante cuánto tiempo
summary: Dónde están los servidores de Zrzur, qué empresas nos ayudan, qué está cifrado y qué no, cuánto tiempo guardamos los datos y cómo descargarlos o borrarlos.
date: 2026-11-13
cover: /blog/private-chat-eu/cover-es.jpg
tags: privacidad, RGPD, app de chat UE, protección de datos
---
Cuando eliges una app de chat para tus amigos o tu comunidad, también eliges quién guarda tus mensajes. Creemos que deberías poder responder a eso en un minuto, no después de leer cuarenta páginas. Este artículo da las respuestas cortas: dónde funciona Zrzur, quién nos ayuda, qué guardamos, durante cuánto tiempo y qué puedes hacer al respecto. Todos los detalles están en nuestra [política de privacidad](/es/legal/privacy).

## Dónde viven tus datos

Los servidores, las bases de datos y el almacenamiento de archivos de Zrzur están alojados por **Datalix en Fráncfort del Meno, Alemania**, dentro de la Unión Europea. Zrzur se gestiona desde Austria, así que se aplica el **RGPD**, y nuestra autoridad de control es la Autoridad austriaca de Protección de Datos.

La voz y el vídeo funcionan en **nuestro propio servidor de voz**, construido sobre el software de código abierto LiveKit. Ninguna empresa externa recibe tu voz ni tu vídeo.

## Las empresas que nos ayudan

Estas empresas tratan datos por encargo nuestro bajo un contrato de encargo de tratamiento:

- **Cloudflare** protege nuestros servidores de ataques y entrega la app. Todo el tráfico hacia nuestra app y nuestros servidores pasa por Cloudflare. Cloudflare tiene su sede en Estados Unidos; las transferencias se basan en el Marco de Privacidad de Datos UE-EE. UU. y en las cláusulas contractuales tipo.
- **Cloudflare Turnstile** comprueba que eres una persona cuando te registras, cuando inicias sesión tras varios intentos fallidos, cuando restableces tu contraseña, cuando pides un nuevo correo de verificación o cuando envías el formulario público de denuncia. No usa cookies con fines publicitarios.
- **Resend** envía los correos del servicio, como la verificación y el restablecimiento de contraseña. Recibe tu dirección de correo y el contenido del correo, y los guarda en Estados Unidos.

Hay dos más que solo entran en juego si tú lo eliges. Cuando activas las notificaciones, un token de notificación y el contenido de la notificación pasan por el servicio push de tu dispositivo o navegador. Y si apoyas a Zrzur en Ko-fi, Ko-fi gestiona ese pago según su propia política de privacidad; no está vinculado a tu cuenta de Zrzur.

Los pagos no están activados en Zrzur, así que ninguna empresa de pagos recibe nada de nosotros.

## Qué está cifrado y qué no

- Todo lo que viaja entre tu dispositivo y nuestros servidores está **cifrado en tránsito** (TLS).
- Las contraseñas se guardan solo como **hash**, nunca en texto plano.
- El **inicio de sesión en dos pasos** está disponible para quien lo quiera.

Queremos ser claros sobre qué está protegido y cómo. Los mensajes de los **canales de servidor no tienen cifrado de extremo a extremo**: se guardan en nuestros servidores para que puedas leerlos en todos tus dispositivos y para que los moderadores de una comunidad puedan leer sus propios canales. **Los mensajes directos y los chats de grupo pueden tener cifrado de extremo a extremo** desde Zrzur 26.5: actívalo y solo las personas de la conversación podrán leerla, no nosotros. En nuestros servidores, las direcciones de correo y los archivos subidos también se guardan cifrados.

## Qué guardamos sobre ti y durante cuánto tiempo

De tu fecha de nacimiento guardamos solo el **mes y el año**, nunca el día, para aplicar la edad mínima de 16 años. Algunos datos se guardan solo durante poco tiempo:

- Registros del servidor web (dirección IP, peticiones): **14 días**.
- Metadatos de voz (quién entró y cuándo): **30 días**.
- Copias de seguridad: los datos borrados pueden quedar en las copias de seguridad **hasta 30 días**, y después se eliminan.

No mostramos a nadie **publicidad basada en perfiles**.

## Descarga tus datos

En **Ajustes › Mis datos** puedes descargar una copia de tus datos en un formato común y legible por máquina. El archivo se guarda **7 días** y después se borra.

## Borra tu cuenta

Puedes borrar tu cuenta tú mismo. Lo confirmas por correo, la cuenta queda **bloqueada al instante** y se **elimina 14 días después**. Durante esos 14 días aún puedes cambiar de opinión escribiendo a privacy@zrzur.com desde la dirección de tu cuenta.

## Más formas de proteger tu privacidad

- **Sesiones**: mira dónde tienes la sesión iniciada y cierra cualquier sesión cuando quieras.
- El **modo streamer** oculta tu correo, tu etiqueta, los enlaces de invitación y las vistas previas de los mensajes directos mientras haces streaming.
- Solo los amigos pueden iniciar un mensaje directo con personas de 16 y 17 años.

## Código abierto

Zrzur es de código abierto bajo la licencia AGPL, así que su funcionamiento no es ningún secreto. Junto con el alojamiento en la UE y una lista corta de proveedores, eso es lo que entendemos por respetuoso con la privacidad: no una promesa, sino cosas que puedes comprobar.

## Pruébalo

[Abre Zrzur](https://app.zrzur.com) y crea una cuenta. Las preguntas sobre tus datos van a privacy@zrzur.com. Para ver todo lo que puede hacer Zrzur, lee [Zrzur como alternativa a Discord](/es/blog/discord-alternative).
