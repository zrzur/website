---
title: "Ejecuta Zrzur en tu propio servidor: guía de autoalojamiento"
summary: Zrzur es de código abierto, así que puedes ejecutar el mismo servidor que mueve zrzur.com en una máquina que controlas. Qué necesitas, los cinco comandos y cómo mantenerlo al día.
date: 2026-12-12
tags: chat autoalojado, autoalojar Zrzur, alternativa a Discord de código abierto, Docker
cover: /blog/self-host-zrzur/cover-es.jpg
---
Zrzur es de código abierto bajo la licencia AGPL-3.0. Eso significa que no dependes de zrzur.com: puedes ejecutar exactamente el mismo código de servidor en una máquina que controlas, en tu propia dirección, para tus amigos, tu comunidad o tu organización. Este artículo explica para quién es, qué necesitas y cómo funciona.

## ¿Tu propio servidor o zrzur.com?

Los dos ejecutan el mismo código. Lo que cambia es quién se ocupa de él.

- **En zrzur.com**, el equipo de Zrzur se encarga de todo. Usas app.zrzur.com con una sola cuenta para todos los servidores, los enlaces de invitación están en zrzur.cc, los datos se guardan en la UE (Fráncfort del Meno), las actualizaciones se hacen por ti, y Discover y Zrzur Designs están incluidos.
- **En tu propio servidor**, eliges la dirección (por ejemplo, chat.example.com), las cuentas son tuyas (abiertas a cualquiera o solo por invitación) y los datos se quedan en tu máquina. A cambio, las actualizaciones, las copias de seguridad y la moderación corren de tu cuenta. Discover y Zrzur Designs no forman parte de la versión autoalojada.

## Para quién es

- **Amigos y familia:** un pequeño ordenador siempre encendido en casa. Necesita un nombre de dominio y tiene que ser accesible desde internet.
- **Comunidades:** un servidor virtual alquilado (VPS) para un grupo de juego, un club o una comunidad abierta, con tus propias normas.
- **Organizaciones:** asociaciones, colegios y empresas que quieren su chat en sus propias máquinas, bajo sus propias políticas.

## Qué necesitas

- Un **servidor Linux** con Docker Engine, el plugin de Docker Compose (versión 2 o posterior), Git, Bash y OpenSSL. La guía no cubre Windows ni macOS: usa Linux o una máquina virtual con Linux.
- Al menos **2 núcleos de CPU, 4 GB de memoria y 20 GB de disco**. Los archivos subidos necesitan más disco con el tiempo.
- Un **nombre de dominio** con un registro DNS A (y AAAA para IPv6) que apunte al servidor.
- Una **cuenta de Cloudflare** para el captcha del registro (Turnstile). No hace falta que tu dominio esté en Cloudflare.
- **Puertos abiertos:** 80 y 443 TCP para la web, 7881 TCP y del 50000 al 50100 UDP para la voz.

## Cinco comandos

Todo viene en un único stack de Docker Compose. Caddy obtiene por sí solo el certificado de Let's Encrypt para tu dominio, y LiveKit aporta la voz, la cámara y la pantalla compartida.

```
git clone https://github.com/zrzur/self-hosted.git
cd self-hosted
./generate_config.sh chat.example.com
docker compose pull
docker compose up -d
```

El script te pide las claves del captcha, si Zrzur está detrás de otro proxy inverso y si quieres activar la cámara y la pantalla compartida. Después abre tu dominio en el navegador y crea la primera cuenta. El correo es opcional: sin él, las cuentas nuevas quedan listas al momento. Configúralo antes de abrir el registro a otras personas.

## Actualizaciones y copias de seguridad

Haz una copia de seguridad antes de cada actualización, porque los cambios en la base de datos se ejecutan solos cuando arranca el servidor. Guarda `secrets.env` en un lugar seguro (sin él no se pueden descifrar los archivos), haz un volcado de la base de datos y copia la carpeta `data/minio`. Luego actualiza con `git pull`, `docker compose pull` y `docker compose up -d`.

## Bots y apps en tu propio servidor

Los bots creados con `@zrzur/sdk` también funcionan en tu servidor: apúntalos a tus direcciones con las opciones `apiUrl`, `wsUrl` y `cdnUrl`. Consulta [Crea tu primer bot de Zrzur](/es/blog/build-a-zrzur-bot).

La guía completa, con todas las opciones, está en la [página de autoalojamiento](/es/selfhost) y en el repositorio [zrzur/self-hosted](https://github.com/zrzur/self-hosted).
