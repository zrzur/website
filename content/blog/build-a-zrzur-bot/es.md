---
title: "Crea tu primer bot de Zrzur con @zrzur/sdk"
summary: Comandos de barra, botones, menús y formularios para tu servidor. Crea un bot en el portal de desarrolladores, instala @zrzur/sdk y responde a tu primer /ping, paso a paso.
date: 2026-12-12
tags: bot de Zrzur, bot de chat, comandos de barra, alternativa a discord.js, desarrolladores
cover: /blog/build-a-zrzur-bot/cover-es.jpg
---
Los bots dan vida a un servidor: dan la bienvenida a los nuevos miembros, hacen encuestas, reparten roles, abren tickets y mantienen el orden. En Zrzur los creas con **@zrzur/sdk**, y su API de bots sigue a discord.js, así que si ya has escrito un bot de Discord, casi todo lo que sabes te sirve.

## Qué necesitas

- **Node.js 22.3 o posterior** (Deno 2.2 también funciona). El SDK trae sus propios tipos de TypeScript y no tiene dependencias nativas.
- Una cuenta de Zrzur y un servidor propio para hacer pruebas. Crear un servidor lleva unos segundos, y es el lugar seguro para probar cosas.

## 1. Crea el bot

Abre el [portal de desarrolladores](https://developers.zrzur.com), crea una aplicación y copia su **token**. El token es la contraseña del bot: guárdalo en una variable de entorno, nunca en tu código, y nunca lo pegues en un chat.

## 2. Instala el SDK

```
npm install @zrzur/sdk
```

## 3. Un bot que responde a /ping

Este es el bot entero. Espera el comando `/ping` y responde «Pong!»:

```
import { Client, Events, GatewayIntentBits } from "@zrzur/sdk/bot";

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.on(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}!`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName === "ping") {
    await interaction.reply("Pong!");
  }
});

client.login(process.env.ZRZUR_BOT_TOKEN);
```

Registra el comando una vez con el cliente REST (el README del SDK explica cómo) y luego arranca el bot con `ZRZUR_BOT_TOKEN` y `ZRZUR_BOT_ID` definidos. Un bot responde a una interacción en menos de 3 segundos, o aplaza su respuesta.

## 4. Añádelo a tu servidor

Invita al bot con el enlace de sus ajustes en el portal. Pruébalo primero en tu propio servidor y luego compártelo con otros.

## Qué puede hacer tu bot

- **Comandos de barra** con opciones, subcomandos y autocompletado, y comandos de clic derecho sobre miembros y mensajes.
- **Botones y menús** para elegir opciones, miembros, roles o canales.
- **Formularios:** formularios emergentes con campos de texto, casillas, opciones y subida de archivos.
- **Mensajes enriquecidos:** embeds, archivos adjuntos y bloques de diseño como secciones, galerías y separadores.
- **Eventos:** mensajes nuevos, miembros y más a través del gateway, con intents para que el bot solo reciba lo que necesita.
- **Interacciones por HTTP:** no hace falta una conexión abierta. Recibe los comandos en tu propia dirección HTTPS, firmados con HMAC-SHA256.

## Empieza con un ejemplo

El repositorio del SDK tiene bots completos para copiar: mensajes de bienvenida, encuestas con botones, roles que cada uno se asigna, tickets con un formulario y un canal privado, comandos de moderación y un bot para noches de juegos que lo usa todo a la vez.

¿Tienes tu propio servidor de Zrzur? Apunta el bot a él con las opciones `apiUrl`, `wsUrl` y `cdnUrl` de `new Client()`. Más información en la [página para desarrolladores](/es/developers), y lee, por favor, los [términos para desarrolladores](/es/legal/developer-terms) antes de publicar un bot.
