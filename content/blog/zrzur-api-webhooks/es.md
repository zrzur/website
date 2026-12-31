---
title: "API y webhooks de Zrzur: la guía para desarrolladores después de tu primer bot"
summary: La API de Zrzur para desarrolladores: API HTTP y eventos en tiempo real, webhooks con embeds, iniciar sesión con Zrzur vía OAuth2, límites de uso y los términos.
date: 2026-12-12
tags: API de Zrzur, webhooks, inicio de sesión OAuth2, API de chat, desarrolladores
cover: /blog/zrzur-api-webhooks/cover-es.jpg
---
Tu primer bot ya funciona; ¿y ahora qué? Esta guía recorre el resto de la API de Zrzur: la API HTTP y los eventos en tiempo real, los webhooks que publican en un canal con una sola petición, «Iniciar sesión con Zrzur» para tu web, los límites de uso y los términos para desarrolladores. Si todavía no has creado un bot, empieza por [tu primer bot de Zrzur](/es/blog/build-a-zrzur-bot): este artículo no lo repite.

## Las piezas de la API de Zrzur

- **La API REST** en `https://api.zrzur.com`. Un bot envía su token en la cabecera `x-bot-token`. Así actúa un programa.
- **El gateway**, un WebSocket en `wss://events.zrzur.com`. Así escucha un programa: mensajes, comandos, clics y cambios de miembros llegan ahí como eventos.
- **Los webhooks**, que publican en un canal sin bot y sin conexión abierta.
- **OAuth2**, que permite a la gente iniciar sesión en tu web con su cuenta de Zrzur.

Es HTTP y WebSocket sin más, así que sirve cualquier lenguaje. Cada ruta que un bot puede usar está publicada como documento OpenAPI, y la referencia completa está en el portal de desarrolladores, en developers.zrzur.com, enlazado desde la [página para desarrolladores](/es/developers).

## Llama a la API desde tu código

En JavaScript o TypeScript, el núcleo de [@zrzur/sdk](https://www.npmjs.com/package/@zrzur/sdk) te da un cliente HTTP tipado y un cliente para el gateway:

```
import { Api, Gateway, Intents } from "@zrzur/sdk";

const api = new Api({
  baseURL: "https://api.zrzur.com",
  authentication: { bot: process.env.ZRZUR_BOT_TOKEN },
});

const me = await api.get("/users/@me");
await api.post(`/channels/${channelId}/messages`, { content: "Hi" });

const gateway = new Gateway({ intents: Intents.Default, resume: true });
gateway.on("event", (packet) => console.log(packet.type));
gateway.connect("wss://events.zrzur.com", process.env.ZRZUR_BOT_TOKEN);
```

El repositorio del SDK también tiene un pequeño ejemplo sin ninguna biblioteca, en JavaScript y en Python.

## Eventos en tiempo real por WebSocket

Sin el SDK, abres el WebSocket y envías un mensaje `Authenticate` con tu token en menos de 15 segundos. El servidor responde `Authenticated`, luego `Ready` con tus datos iniciales, y solo entonces empiezan a llegar los eventos. Envía un `Ping` cada 20 segundos para seguir conectado.

**Los intents** deciden qué eventos recibes, para que un bot solo reciba lo que necesita. Tres son privilegiados: el contenido de los mensajes, la lista de miembros y la presencia. Los activas en el portal de desarrolladores, y un bot que está en más de 100 servidores solo los conserva si Zrzur lo aprueba.

## Webhooks: publica en un canal con una petición

Un webhook encaja con una tarea de CI, un script de monitorización, un formulario o un canal de noticias. Créalo en **Ajustes del servidor → Webhooks**, o en los ajustes de un canal, en **Webhooks**; necesitas el permiso **Gestionar webhooks**. Un bot también puede crearlos.

La dirección se muestra **una sola vez**, así que guárdala. Quien la tenga puede publicar, así que trátala como una contraseña. Si se filtra, crea un token nuevo y el antiguo deja de funcionar al instante.

```
curl -X POST "https://api.zrzur.com/webhooks/$WEBHOOK_ID/$WEBHOOK_TOKEN?wait=true" \
  -H "content-type: application/json" \
  -d '{"content": "Build finished", "username": "CI"}'
```

Con el SDK, `WebhookClient` solo necesita la dirección, sin token de bot:

```
import { EmbedBuilder, WebhookClient } from "@zrzur/sdk/bot";

const hook = new WebhookClient({ url: process.env.ZRZUR_WEBHOOK_URL });

await hook.send({
  content: "Build passed",
  username: "CI",
  embeds: [new EmbedBuilder().setTitle("main").setColor(0x57f287)],
});
```

Conviene saber:

- Un mensaje admite hasta 2000 caracteres, 10 embeds y 5 archivos.
- Un webhook nuevo no puede mencionar a `@everyone` ni a roles hasta que alguien con permisos de gestión lo permita.
- Solo los webhooks creados por un bot pueden llevar botones y menús, y los clics van a ese bot.
- Hay formatos listos para entregas de GitHub y mensajes al estilo de Slack, así que muchas herramientas existentes pueden publicar directamente en Zrzur.

## Iniciar sesión con Zrzur (OAuth2)

OAuth2 permite a la gente iniciar sesión en tu web con su cuenta de Zrzur. En el portal de desarrolladores, abre la pestaña **OAuth2** de tu aplicación y añade tus **URI de redirección**. Después elige los **Ámbitos** (scopes) que necesitas:

- `identify`: quién es la persona.
- `servers.read`: en qué servidores está y qué puede hacer en ellos.
- `applications.commands`: tus comandos se pueden añadir.
- `bot.install`: instalar tu bot en un servidor que elige la persona.

El flujo es el habitual con código de autorización, y PKCE es siempre obligatorio, incluso con un secreto de cliente. Un código funciona una vez y hay que canjearlo en menos de 10 minutos. Los tokens de acceso duran 1 hora y los de actualización 30 días, y cada token de actualización funciona una sola vez. Un token de acceso solo lee quién es alguien y sus servidores: nunca actúa en nombre de esa persona en el resto de la API. La gente puede retirar el acceso a tu aplicación en sus ajustes cuando quiera.

¿Creas un panel para tu bot? Pide solo los servidores que la persona puede gestionar, y vuelve a comprobar sus permisos en tu lado antes de cada cambio.

## Límites de uso

Cada ruta cuenta contra un bucket en una ventana de 10 segundos, y un bot hace como mucho 50 peticiones por segundo en total. Cada respuesta lleva cabeceras `X-RateLimit-*` que indican cómo vas. Por encima del límite, la API responde `429` con `retry_after` en milisegundos: espera ese tiempo y vuelve a intentarlo. El SDK espera los límites cortos por ti.

Los webhooks tienen sus propios límites: 5 mensajes en 2 segundos por webhook, y 30 por minuto para todos los webhooks de un canal juntos.

## Los términos para desarrolladores en palabras sencillas

Antes de publicar nada, lee los [términos para desarrolladores](/es/legal/developer-terms). En resumen:

- **Guarda los tokens en secreto.** Tokens de bot, secretos de cliente y direcciones de webhook son contraseñas. Nunca ejecutes un bot en una cuenta de usuario normal.
- **Respeta los límites**, y no los esquives con más tokens, cuentas o direcciones.
- **Usa los menos datos posibles.** Pide solo los ámbitos que necesitas, publica un aviso de privacidad y borra los datos cuando la gente lo pida.
- **Nada de scraping ni de vender datos**, y nada de entrenar IA con mensajes sin el consentimiento claro de todos.
- **Sé honesto:** marca los bots como bots, y no hagas que tu aplicación parezca oficial o hecha por Zrzur.
- Los bots que están en más de 100 servidores deben estar verificados.

## ¿Y ahora qué?

¿Tienes tu propio servidor? El SDK acepta las direcciones de tu servidor como opciones; la [guía de autoalojamiento](/es/blog/self-host-zrzur) explica cómo montar uno. Empieza un bot de prueba con [tu primer bot de Zrzur](/es/blog/build-a-zrzur-bot), descubre todo lo que hace Zrzur en [todo Zrzur en un artículo](/es/blog/everything-in-zrzur) y lee el código de `@zrzur/sdk` en [GitHub](https://github.com/zrzur/sdk-js). ¿Quieres ayudar a construir el propio Zrzur? Mira [cómo contribuir](/es/blog/contribute-to-zrzur).
