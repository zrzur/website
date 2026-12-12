---
title: Mantén tu servidor seguro: AutoMod, modo lento y pausas
summary: Roles, filtros de AutoMod, modo lento, aislamientos, baneos, el registro de auditoría y pausas ante ataques. Una guía práctica para moderar una comunidad en Zrzur.
date: 2026-11-13
cover: /blog/moderate-your-server/cover-es.jpg
tags: moderación, AutoMod, seguridad de la comunidad, moderación de servidores, antispam
---
Una comunidad crece mejor cuando la gente se siente segura en ella. Para eso no hace falta un gran equipo de moderación: hacen falta buenas herramientas, configuradas una vez, que hagan la parte aburrida por ti. Esta guía recorre las herramientas de moderación de Zrzur, desde los roles hasta las pausas de emergencia, y cómo configurar cada una.

## Empieza por los roles y los permisos

Todo servidor seguro empieza por los **roles**. Un rol es un conjunto de permisos: quién puede leer un canal, quién puede escribir, quién puede borrar mensajes, quién puede aislar o banear. Un servidor puede tener hasta **200 roles**, y los permisos se pueden fijar para todo el servidor o cambiar para **cada canal** por separado.

Una configuración sencilla que funciona para la mayoría de las comunidades:

- **Todos**: leer y escribir en los canales públicos, nada más.
- **Moderadores**: borrar mensajes, aislar y expulsar miembros, ver el registro de auditoría.
- **Administradores**: todo, incluidos los ajustes del servidor.

Deja los canales de anuncios para que solo escriba tu equipo, y da a los nuevos miembros su propio canal donde saludar.

## AutoMod: filtros que trabajan mientras duermes

**AutoMod** revisa los mensajes antes de que aparezcan. Lo encuentras en **Ajustes del servidor › Protección**, en Filtros. Cada regla busca una sola cosa:

- **Palabras bloqueadas**: palabras y frases, una por línea. Pon `*` al principio o al final para que coincida con parte de una palabra, y mantén una lista de palabras que **siempre se permiten**. Hay una lista opcional de **insultos árabes** habituales para empezar: actívala y se convierte en una regla que puedes editar.
- **Spam de menciones**: el máximo de menciones permitidas en un mensaje.
- **Spam de enlaces**: enlaces de miembros que se unieron hace menos de 10 minutos, 1 hora, 1 día o 7 días. Puedes indicar **dominios permitidos** que siempre están bien.
- **Mensajes repetidos**: el mismo texto en varios canales en un breve plazo que tú eliges, el patrón clásico del spam.

Cuando una regla coincide, AutoMod puede hacer una o varias cosas: **bloquear** el mensaje, **enviar una alerta** a un canal que lee tu equipo y **aislar** al remitente durante 1 minuto, 10 minutos, 1 hora, 1 día o 7 días. El remitente ve una nota breve de que el AutoMod del servidor bloqueó el mensaje.

## Modo lento para canales con mucho movimiento

Cuando un canal va demasiado rápido para leerlo, activa el **modo lento** en los ajustes del canal. Así cada miembro tiene que esperar un poco entre mensajes. Los roles que necesitan hablar con libertad, como tu equipo, pueden quedar **exentos del modo lento**.

## Aislamientos, expulsiones y baneos

No todos los problemas necesitan un baneo.

- Un **aislamiento** impide a alguien participar durante un tiempo: puede leer, pero no escribir ni hablar.
- Una **expulsión** saca a alguien del servidor; puede volver con una nueva invitación.
- Un **baneo** lo saca para siempre: las personas baneadas no pueden volver a unirse, ni siquiera con una invitación, hasta que les quites el baneo.

Cuando actúas sobre un miembro, puedes escribir un **motivo**. Se guarda en el registro de auditoría, para que el resto de tu equipo sepa por qué.

## Quién puede unirse

En **Ajustes del servidor › Acceso** decides cómo entra la gente:

- **Verificación**: antes de que alguien pueda escribir, pide un correo verificado; o un correo verificado y una cuenta con más de 5 minutos; o todo eso y 10 minutos en tu servidor.
- **Normas que aceptar**: los nuevos miembros leen y aceptan tus normas antes de escribir.
- **Solicitudes para unirse**: en lugar de unirse al instante, la gente envía una solicitud y tu equipo la aprueba a mano.

## Emergencia: pausa con un clic

A veces un servidor sufre un ataque: muchas cuentas nuevas se unen a la vez y empiezan a publicar. Para eso existe **Ajustes del servidor › Protección**, en Emergencia. Con un clic puedes:

- **Pausar invitaciones**: nadie nuevo puede unirse, ni siquiera con un enlace.
- **Pausar los mensajes directos** entre los miembros de tu servidor.

Cada pausa dura **1 hora, 6 horas, 12 horas o 1 día**, y puedes terminarla antes con **Terminar ahora**. Quien intente unirse mientras tanto ve una nota breve de que el servidor ha pausado por ahora la entrada de nuevos miembros.

## El registro de auditoría: quién cambió qué

El **registro de auditoría** lista los cambios en tu servidor: roles, canales, baneos y ajustes, quién los hizo y el motivo. Cuando algo parece ir mal, es el primer sitio que hay que mirar.

## Estadísticas: mira cómo va tu comunidad

Las **Estadísticas** muestran cómo crece tu servidor: mensajes por canal, quién entró y quién se fue, y cuántas personas escriben cada día. Un salto repentino de nuevos miembros suele ser la primera señal de que algo va mal.

## Cuándo avisarnos

Tus herramientas se ocupan de tu servidor. Para cualquier cosa ilegal, o una persona que hace daño a otros en varios servidores, **denuncia** el mensaje, el perfil o el servidor, y nuestro equipo lo revisa. Además, solo los amigos pueden iniciar un mensaje directo con personas de 16 y 17 años.

## Pruébalo

Todas estas herramientas vienen con cada servidor. [Abre Zrzur](https://app.zrzur.com), crea un servidor y dedica cinco minutos a los **Ajustes del servidor**: configura tus roles, una regla de AutoMod contra el spam y tus normas que aceptar. Si estás montando una comunidad nueva, lee después nuestra guía sobre [cómo montar un servidor de comunidad](/es/blog/set-up-community-server).
