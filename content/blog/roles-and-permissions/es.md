---
title: "Roles y permisos en Zrzur, explicados de forma sencilla"
summary: Cómo funcionan los roles y permisos en Zrzur: colores, orden de los roles, excepciones de canales y categorías, roles vinculados y ajustes listos para tu equipo.
date: 2026-12-12
tags: roles Zrzur, permisos del servidor, alternativa a los roles de Discord, permisos de canales, rol de moderador
cover: /blog/roles-and-permissions/cover-es.jpg
---
Los roles deciden quién puede hacer qué en tu servidor: quién lee un canal, quién escribe en él, quién modera. Esta guía explica los roles y permisos de Zrzur con palabras sencillas, desde tu primer rol hasta las categorías privadas, el orden de los roles y los roles vinculados, con ajustes listos para copiar.

## Qué es un rol

Un rol es un nombre para un grupo de miembros, con permisos y un color. Los encuentras en **Ajustes del servidor → Roles**. Pulsa **Crear rol**, escribe un **Nombre del rol** y elige lo que puede hacer. Un servidor puede tener hasta 250 roles.

Antes de cualquier rol están los **Permisos predeterminados**: lo que cada miembro puede hacer, tenga roles o no. Mantenlos modestos. Cada rol que das añade derechos por encima.

Das y quitas roles desde la lista de miembros, o dejas que cada uno elija los suyos con las preguntas de bienvenida, como explica nuestra guía para [montar un servidor de comunidad](/es/blog/set-up-community-server).

## Colores, iconos y mostrar el rol por separado

En los ajustes del rol puedes elegir:

- **Color del rol**: los nombres de sus miembros lo toman en el servidor. El color del rol gana al color de nombre que cada persona eligió, aunque su fuente y su efecto se mantienen.
- **Icono del rol**: una pequeña imagen junto al nombre de los miembros.
- **Mostrar miembros por separado**: los miembros del rol aparecen en su propio grupo en la lista de miembros, por ejemplo tu equipo arriba del todo.

## Los permisos más importantes

Hay muchos permisos, agrupados por lo que tocan. Estos son los primeros en los que pensar:

- **Ver canal**, **Enviar mensajes** y **Leer el historial de mensajes**: lo básico para leer y escribir.
- **Conectar** y **Hablar**: entrar en los canales de voz y hablar en ellos.
- **Gestionar mensajes**: borrar y fijar mensajes de otros.
- **Aislar temporalmente a miembros**, **Expulsar miembros** y **Banear miembros**: la moderación, y solo sobre miembros de rango inferior.
- **Ver el registro de auditoría**: saber quién cambió qué en el servidor.
- **Asignar roles**: dar roles inferiores a miembros de rango inferior.
- **Gestionar roles**, **Gestionar permisos**, **Gestionar canales** y **Gestionar servidor**: cambiar el propio servidor. Juntos se acercan al control total.
- **Administrador**: todos los derechos en todos los canales, también los privados. Solo un administrador o el propietario puede darlo. Dáselo solo a gente de confianza.
- **Mencionar a todos** e **Invitar a otros**: mejor reservarlos a roles de confianza en servidores grandes.

## Excepciones de canales y categorías

Los permisos de todo el servidor son el punto de partida. Un canal o una categoría puede cambiarlos con **excepciones**. Para cada permiso, un rol recibe una de tres opciones:

- **Permitir**: este rol puede, aquí.
- **Denegar**: este rol no puede, aquí.
- **Predeterminado (heredar)**: no cambia nada; el rol conserva lo que tiene.

Haz un canal privado y solo lo verán los roles a los que dejes entrar. El propietario del servidor y los administradores siempre ven todos los canales. También puedes añadir excepciones para personas concretas.

Si pones excepciones en una **categoría**, cada canal de dentro **sigue la categoría**, hasta que cambies los permisos del propio canal. ¿Cambiaste uno por error? Pulsa **Seguir la categoría**: se quitan los permisos de roles propios del canal y vuelve a usar los de la categoría.

## Cómo funciona el orden de los roles

En **Ajustes del servidor → Roles**, los roles aparecen del más alto al más bajo. Arrástralos para cambiar el orden: un rol más arriba en la lista tiene más rango que los de abajo.

El orden importa de dos maneras:

- **Cuando los roles no coinciden, gana el más alto.** Si uno de tus roles permite algo en un canal y otro más alto lo deniega, cuenta la denegación.
- **Solo actúas por debajo de ti.** Nadie puede cambiar un rol al nivel de su rol más alto o por encima, ni expulsar, banear o aislar temporalmente a alguien con un rol más alto.

Así que pon el rol de administración arriba, los moderadores debajo y los roles normales más abajo.
Quien creó el servidor es su **propietario**. Tiene todos los derechos, ve todos los canales y nadie puede expulsarlo, banearlo ni aislarlo temporalmente. La propiedad puede pasar a otra persona con **Transferir la propiedad**; después, el nuevo propietario podrá echarte, así que piénsalo bien.

## Roles vinculados

Nuevo en Zrzur 26.5: un rol puede ser un **rol vinculado**. En los ajustes del rol, elige un servicio en **Rol vinculado**. Los miembros que hayan vinculado una cuenta de ese servicio en **Ajustes → Conexiones** toman el rol por sí mismos desde **Edita tu identidad** en el menú del servidor, y lo pierden al desvincularla. Solo funciona con roles sin permisos de moderación.

## Configuraciones habituales

- **Moderador**: Gestionar mensajes, Aislar temporalmente a miembros, Expulsar miembros, Ver el registro de auditoría y quizá Banear miembros y Omitir el modo lento. Nunca Administrador.
- **Miembro**: un rol que recibe cada recién llegado al entrar, o tras las reglas y las preguntas de bienvenida. Dale Ver canal y Enviar mensajes en los canales de la comunidad, y mantén limitados los permisos predeterminados.
- **Silenciado**: un rol con **Denegar** en Enviar mensajes y Hablar, puesto en tus categorías para que todos los canales lo sigan. Colócalo por encima del rol de miembro para que su denegación gane. Para pausas cortas, un **aislamiento temporal** suele ser más sencillo.
- **Verificado**: un rol que das a quien ha demostrado quién es, por ejemplo tras una solicitud. Ábrele un canal que los demás no vean.

Antes de guardar, usa **Ver como rol**: muestra los canales y las acciones de un rol. Solo cambia tu vista, así que nada se rompe mientras compruebas.

## Errores que evitar

- Dar **Administrador** a un ayudante. Elige los permisos exactos.
- Poner un rol nuevo **por encima** del tuyo: ya no podrás cambiarlo.
- Demasiado en los **Permisos predeterminados**. Todos los miembros los reciben, incluso un desconocido con un enlace de invitación.
- Cambiar muchos canales uno a uno. Ajusta la categoría y deja que los canales la sigan.
- Dejar activado **Todos pueden publicar con otro nombre**. Cualquiera podría escribir como «Admin». Si tu servidor no lo necesita, dáselo solo a un rol.

## Y ahora qué

Lee cómo [mantener tu servidor seguro](/es/blog/moderate-your-server) con AutoMod, modo lento y aislamientos, y cómo dejar entrar a la gente con las [solicitudes del servidor](/es/blog/server-applications). ¿Palabras nuevas? Mira [las palabras de Zrzur explicadas](/es/blog/zrzur-words-explained), y todo lo demás en [todo lo que hay en Zrzur](/es/blog/everything-in-zrzur). ¿Listo? [Abre Zrzur](https://app.zrzur.com) y crea tu primer rol.
