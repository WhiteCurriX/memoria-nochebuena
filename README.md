# 🎄 Memoria de Nochebuena

Juego de memoria con temática navideña para el **Interciclo** de 1º DAM. Hay que dar la vuelta a las cartas por parejas hasta encontrar los 8 dibujos repetidos: árboles, regalos, renos, muñecos de nieve…

La idea era que el protagonista fuese el **CSS**: el diseño, el giro de las cartas, la nieve, las luces y casi todas las animaciones están hechas con CSS. JavaScript solo se encarga de lo justo: barajar, comprobar si dos cartas coinciden y llevar la cuenta.

---

## ▶️ Cómo ejecutarlo

No hace falta instalar nada.

1. Descarga o clona el repositorio:
   ```bash
   git clone https://github.com/WhiteCurriX/memoria-nochebuena.git
   ```
2. Abre el archivo `index.html` con cualquier navegador (Chrome, Firefox, Edge…).

También se puede abrir con la extensión **Live Server** de VS Code.

## 🎮 Cómo se juega

1. Pulsa una carta para darle la vuelta y después pulsa otra.
2. Si los dos dibujos son iguales, la pareja se queda descubierta y se pone en verde.
3. Si no lo son, las cartas tiemblan y se vuelven a tapar. Toca acordarse de dónde estaban.
4. La partida termina cuando encuentras las **8 parejas**.
5. El objetivo es hacerlo en los **menos movimientos posibles** (un movimiento = girar dos cartas). Si empatas en movimientos, gana el menor tiempo.

La mejor partida se guarda en el navegador, así que puedes intentar superarte.

**Con teclado:** `Tab` para entrar en el tablero, las **flechas** para moverte entre cartas y `Enter` o `Espacio` para girarlas.

## 🎨 Lo que se ha hecho con CSS

| Requisito | Dónde está |
|---|---|
| **Animaciones con `@keyframes`** (más de dos) | `css/animations.css`: `snowfall` y `sway` (nieve), `blink` (luces), `twinkle` (estrella), `deal` (reparto de cartas), `match-pop` (pareja), `shake` (fallo), `pop-in`, `star-spin` y `confetti-fall` (victoria) |
| **Transiciones** | Giro 3D de las cartas (`transform` con `perspective` y `backface-visibility`), botones, cambio de color de las parejas |
| **Flexbox** | Cabecera, marcadores, guirnalda de luces y confeti |
| **Grid** | Distribución general (reglas + tablero) y el tablero de 4 × 4 |
| **Responsive** | En móvil el panel de reglas baja debajo del tablero y el tablero se adapta a la altura de la pantalla |

Otros detalles:

- Variables CSS (`:root`) para colores, espaciados y tipografías, con colores en `oklch`.
- El reverso de las cartas es papel de regalo hecho solo con degradados y pseudoelementos (`::before` y `::after`), sin imágenes.
- Solo se animan `transform` y `opacity` para que vaya fluido.
- Si el sistema tiene activado **reducir movimiento** (`prefers-reduced-motion`), se quitan la nieve y las animaciones.

## 📁 Estructura

```
memoria-nochebuena/
├── index.html
├── css/
│   ├── styles.css       → diseño, layout y cartas
│   └── animations.css   → todas las animaciones @keyframes
├── js/
│   └── game.js          → lógica del juego
└── README.md
```

## 🤖 Uso de IA

He usado **Claude** (asistente de IA de Anthropic) como apoyo durante el proyecto:

- **Para qué:** generar la base del código HTML, CSS y JavaScript a partir de la idea del juego y de los requisitos de la práctica, proponer la dirección visual (colores, tipografías) y revisar errores.
- **Qué he hecho yo:** elegir el tipo de juego y la temática, revisar y probar el resultado en el navegador, pedir cambios y organizar el repositorio por versiones con commits convencionales.
- **Qué he aprendido:** cómo funciona el giro 3D de una carta con `perspective`, `transform-style: preserve-3d` y `backface-visibility`; por qué conviene animar solo `transform` y `opacity`; cómo controlar el ritmo de varias animaciones con `animation-delay`; y el algoritmo de Fisher-Yates para barajar.

Todo el código ha sido revisado y probado antes de entregarlo.

---

Curro Romero Díaz · 1º DAM · Davante MEDAC Sevilla · 2026
