import bold from "../assets/fonts/Minecraft-Bold.woff2";
import boldFallback from "../assets/fonts/Minecraft-Bold.woff";
import boldItalic from "../assets/fonts/Minecraft-BoldItalic.woff2";
import boldItalicFallback from "../assets/fonts/Minecraft-BoldItalic.woff";
import italic from "../assets/fonts/Minecraft-Italic.woff2";
import italicFallback from "../assets/fonts/Minecraft-Italic.woff";
import regular from "../assets/fonts/Minecraft-Regular.woff2";
import regularFallback from "../assets/fonts/Minecraft-Regular.woff";

const fontStyle = document.createElement("style");
fontStyle.id = "minecraft-font-faces";
fontStyle.textContent = `
  @font-face {
    font-family: "Minecraft";
    src: url("${italic}") format("woff2"), url("${italicFallback}") format("woff");
    font-weight: normal;
    font-style: italic;
    font-display: swap;
  }
  @font-face {
    font-family: "Minecraft";
    src: url("${bold}") format("woff2"), url("${boldFallback}") format("woff");
    font-weight: bold;
    font-style: normal;
    font-display: swap;
  }
  @font-face {
    font-family: "Minecraft";
    src: url("${boldItalic}") format("woff2"), url("${boldItalicFallback}") format("woff");
    font-weight: bold;
    font-style: italic;
    font-display: swap;
  }
  @font-face {
    font-family: "Minecraft";
    src: url("${regular}") format("woff2"), url("${regularFallback}") format("woff");
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }
`;

document.head.appendChild(fontStyle);
