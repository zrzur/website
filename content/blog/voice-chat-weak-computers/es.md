---
title: "Chat de voz para ordenadores modestos: lo que Zrzur necesita"
summary: "Cuánta memoria usa Zrzur en el chat de voz, medido por nosotros: unos 15 MB en la pequeña app de voz y unos 230 MB en una llamada con la app de escritorio."
date: 2026-12-31
tags: chat de voz para PC modesto, chat de voz ligero, ordenador con pocos recursos, chat de voz para juegos, alternativa a Discord
cover: /blog/voice-chat-weak-computers/cover-es.jpg
---
En un ordenador antiguo o barato, el juego necesita todo lo que pueda conseguir. Una aplicación de voz que ocupa cientos de megabytes a su lado puede marcar la diferencia entre jugar fluido y a tirones. Este artículo muestra, con nuestros propios números, cuánta memoria ocupa Zrzur y qué puedes desactivar.

## Lo que medimos

| Aplicación y momento | Memoria |
|---|---|
| Zrzur Voice, oculta | unos 13 MB |
| Zrzur Voice, en una llamada con el chat abierto | unos 15 MB |
| App de escritorio, recién abierta | unos 120 MB |
| App de escritorio, en una llamada de voz | unos 230 MB |
| App de escritorio, en una llamada compartiendo pantalla a 1080p y 60 fotogramas | unos 380 MB |

Cómo leer estos números:

- Son la memoria privada en Windows 11, en nuestro propio ordenador. En el tuyo serán distintos, sobre todo por el controlador gráfico.
- La app de escritorio se midió el 20 de diciembre de 2026, poco antes de salir la versión 27.0.1. Si miras muchas imágenes y perfiles, ocupa más.
- No hemos medido la versión del navegador, macOS ni Linux, y no probamos otras aplicaciones. Por eso aquí no comparamos.

## Cuál usar

- **Zrzur Voice** es una pequeña app aparte para jugar: tus salas de voz, el chat de la sala en la que estás y compartir pantalla. Mientras está oculta no dibuja nada. Entras con tu cuenta de siempre. [Descárgala en GitHub](https://github.com/zrzur/voice/releases/latest).
- **La ventana de voz de la app de escritorio** muestra solo tus salas, la llamada y su chat. Existe desde la versión 27.0.2; se activa en los ajustes de escritorio de la app. Va bien si quieres la app completa cuando acaba la partida.
- **El navegador** no necesita instalación, pero también ocupa memoria. En un ordenador modesto, cierra las demás pestañas o usa una de las dos opciones anteriores.

## Qué ayuda en un ordenador modesto

1. **No compartas pantalla mientras juegas.** En nuestras medidas, compartir sumó unos 150 MB, y el ordenador además tiene que codificar la imagen.
2. **Si tienes que compartir, hazlo en pequeño.** Elige menos resolución y menos fotogramas en los ajustes de compartir.
3. **Oculta las transmisiones que no estás viendo.** La app de escritorio no recibe los vídeos que no ves.
4. **Prueba sin el filtro de ruido más fuerte.** En Zrzur Voice, el aislamiento de ruido adicional ocupa unos 50 MB más durante la llamada.
5. **Usa auriculares con micrófono.** Puede que entonces no necesites los filtros.
6. **Activa «Ahorrar datos» y «Reducir el movimiento»** en los ajustes, y las animaciones y los vídeos esperarán.

Una conexión floja es un problema distinto de un ordenador flojo. Cuando la conexión empeora, Zrzur baja la tasa de datos del sonido para que la llamada aguante, y después la vuelve a subir.

## Lo que aún no está

Los instaladores no están firmados, así que Windows y macOS muestran un aviso la primera vez; la [página de descarga](/es/download) lo explica. La voz en la app de escritorio se ha probado por ahora en Windows, y el overlay de juego solo existe ahí.

## Pruébalo

Instala Zrzur Voice, entra en una sala con un amigo, abre tu juego más pesado y mira el administrador de tareas. Si tus números están lejos de los nuestros, [cuéntanoslo](/es/legal/contact): queremos saberlo. Todo lo demás sobre la voz está en [chat de voz y compartir pantalla](/es/blog/voice-chat-screen-sharing).
