// ===== INTRO SPLASH =====
window.addEventListener("DOMContentLoaded", () => {
  const splash = document.getElementById("splash");
  const app = document.getElementById("app");

  // Splash dura un momento, luego se quita y aparece la app
  setTimeout(() => {
    if (splash) splash.classList.add("out");
  }, 1800);

  setTimeout(() => {
    if (splash) splash.remove();
    if (app) app.classList.remove("hidden");
  }, 5000);
});

// ===== CHATBOT =====
const chat = document.getElementById("chat");
const form = document.getElementById("form");
const input = document.getElementById("input");

// Función para normalizar texto (eliminar tildes y caracteres especiales)
function normalizarTexto(texto) {
  return texto.toLowerCase()
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "") // Eliminar tildes
              .replace(/[^\w\s]/g, ' ')        // Eliminar puntuación
              .replace(/\s+/g, ' ')             // Espacios múltiples a uno
              .trim();
}

function addMsg(text, who){
  const p = document.createElement("p");
  p.textContent = (who === "user" ? "Tú: " : "Bot: ") + text;
  chat.appendChild(p);
  chat.scrollTop = chat.scrollHeight;
}

function answer(q){
  // Normalizar pregunta: minúsculas y sin tildes
  const originalQ = q.toLowerCase();
  const qNorm = normalizarTexto(q);
  
  // ===== VERIFICACIÓN ESPECIAL PARA PADRES (MÁXIMA PRIORIDAD) =====
  if(originalQ.includes("padres") || originalQ.includes("madre") || originalQ.includes("padre") || 
     originalQ.includes("margarita") || originalQ.includes("gregorio") || originalQ.includes("mama") || 
     originalQ.includes("papa") || originalQ.includes("familia") || (originalQ.includes("hijo") && originalQ.includes("sandino"))){
    return "Los padres del General Sandino fueron: Margarita Calderón y Gregorio Sandino.\n\n• Margarita Calderón: Campesina trabajadora de origen humilde, originaria de Niquinohomo.\n• Gregorio Sandino: Hacendado y agricultor de la región, provenía de una familia acomodada.\n\nSandino fue hijo natural (no matrimonial) de ambos, y creció principalmente con su madre en Niquinohomo.";
  }
  
  // ===== VERIFICACIÓN DE AÑOS =====
  if(qNorm.match(/\b(18\d{2}|19\d{2})\b/)){
    const año = qNorm.match(/\b(18\d{2}|19\d{2})\b/)[0];
    if(año === "1895") return "Sandino nació en 1895, específicamente el 18 de mayo en Niquinohomo.";
    if(año === "1927") return "En 1927: Sandino inició su lucha armada (mayo) y rechazó el Pacto del Espino Negro (4 de mayo).";
    if(año === "1933") return "En 1933 se retiraron las tropas estadounidenses de Nicaragua (enero).";
    if(año === "1934") return "Sandino fue asesinado en 1934, el 21 de febrero.";
  }

  // ===== SALUDOS =====
  if(originalQ.includes("hola") || originalQ.includes("buenas") || originalQ.includes("buenos dias") || originalQ.includes("buenas tardes")){
    return "¡Hola! Soy G.E.S.T.A. 😊 Puedo ayudarte con datos sobre Sandino: Espino Negro, retirada final, ideales, lucha, sus padres y más.";
  }

  if(originalQ.includes("como estas") || originalQ.includes("que tal") || originalQ.includes("como va")){
    return "¡Estoy listo para ayudarte! 💪 Pregúntame sobre Sandino o la historia de Nicaragua.";
  }

  // ===== IDENTIDAD =====
  if((originalQ.includes("quien") || originalQ.includes("quien es") || originalQ.includes("quien fue"))) {
    return "Augusto C. Sandino fue el líder de la resistencia contra la intervención estadounidense en Nicaragua. Se le conoce como el “General de Hombres Libres”. Pregúntame sobre sus padres, lucha o ideales.";
  }


  if(originalQ.includes("nombre completo") || originalQ.includes("nombre verdadero") || originalQ.includes("nombre real")){
    return "Su nombre completo era Augusto Nicolás Calderón Sandino.";
  }

  if(originalQ.includes("cuando nació") || originalQ.includes("fecha de nacimiento") || originalQ.includes("que dia nacio") || (originalQ.includes("nacimiento") && originalQ.includes("sandino"))){
    return "Sandino nació el 18 de mayo de 1895 en Niquinohomo, Nicaragua.";
  }

  if(originalQ.includes("donde nació") || originalQ.includes("lugar de nacimiento") || originalQ.includes("en que ciudad nacio") || (originalQ.includes("lugar") && originalQ.includes("nacio"))){
    return "Sandino nació en Niquinohomo, en el departamento de Masaya, Nicaragua.";
  }

  // ===== LUCHA Y GUERRA =====
  if((originalQ.includes("lucha") || originalQ.includes("resistencia") || originalQ.includes("guerrilla")) && originalQ.includes("sandino")){
    return "Sandino lideró una guerrilla contra la ocupación estadounidense entre 1927 y 1933, defendiendo la soberanía nacional de Nicaragua con el Ejército Defensor de la Soberanía Nacional (EDSN).";
  }

  if(originalQ.includes("ejercito") || originalQ.includes("edsn") || (originalQ.includes("ejercito") && originalQ.includes("defensor"))){
    return "Sandino fundó el Ejército Defensor de la Soberanía Nacional (EDSN) el 2 de septiembre de 1927, con el que combatió a las fuerzas extranjeras y llegó a tener más de 3,000 combatientes.";
  }

  if(originalQ.includes("marines") || originalQ.includes("marinos") || originalQ.includes("tropas") || originalQ.includes("ocupacion") || originalQ.includes("intervencion") || originalQ.includes("americanos") || originalQ.includes("estadounidenses")){
    return "Los marines estadounidenses ocuparon Nicaragua desde 1912 hasta 1933. La resistencia liderada por Sandino fue clave para su retirada final en 1933.";
  }

  // ===== ESPINO NEGRO =====
  if(originalQ.includes("espino") || (originalQ.includes("pacto") && originalQ.includes("negro"))){
    return "Sandino rechazó el Pacto del Espino Negro (1927) porque consideró que no garantizaba la soberanía nacional ni resolvía la intervención extranjera. Este pacto fue firmado por José María Moncada y Henry Stimson.";
  }

  if(originalQ.includes("pacto") && !originalQ.includes("espino")){
    return "El Pacto del Espino Negro fue un acuerdo que buscaba poner fin al conflicto, pero Sandino lo rechazó por considerarlo injusto para Nicaragua. Fue firmado el 4 de mayo de 1927.";
  }

  // ===== RETIRADA =====
  if(originalQ.includes("retirada") || originalQ.includes("se fueron") || originalQ.includes("retiro") || originalQ.includes("partida") || originalQ.includes("fin ocupacion")){
    return "La resistencia constante de Sandino influyó en el retiro de las tropas estadounidenses. La retirada final ocurrió en enero de 1933, cuando los últimos marines abandonaron Nicaragua.";
  }

  if(originalQ.includes("1933")){
    return "En 1933 se concretó la retirada de las tropas estadounidenses de Nicaragua, en gran parte gracias a la lucha de Sandino.";
  }

  // ===== IDEALES =====
  if(originalQ.includes("cuales fueron los ideales de sandino") || originalQ.includes("pensamiento") || originalQ.includes("ideas") || originalQ.includes("filosofia")){
    return "Sandino defendía la soberanía, la dignidad nacional, la justicia social, el antiimperialismo y la independencia de Nicaragua. También tenía influencias espirituales y masónicas.";
  }

  if(originalQ.includes("soberania") || originalQ.includes("independencia") || originalQ.includes("autonomia")){
    return "Para Sandino, la soberanía significaba que Nicaragua debía gobernarse sin intervención extranjera. Su lema era: 'La soberanía de un pueblo no se discute, se defiende con las armas en la mano'.";
  }

  // ===== MUERTE =====
  if(originalQ.includes("muerte") || originalQ.includes("murio") ||originalQ.includes("asesinato") || originalQ.includes("asesinado") || originalQ.includes("mataron") || originalQ.includes("fallecio")){
    return "Sandino fue asesinado el 21 de febrero de 1934, a los 38 años, tras asistir a una reunión con el presidente Sacasa en Managua. Fue ejecutado por la Guardia Nacional.";
  }

  if(originalQ.includes("quien lo mato") || originalQ.includes("asesino") || originalQ.includes("responsable") || (originalQ.includes("quien") && originalQ.includes("mato"))){
    return "Sandino fue asesinado por órdenes del régimen de Anastasio Somoza García, entonces jefe de la Guardia Nacional. El asesinato ocurrió en la carretera a Larreynaga.";
  }

  // ===== FRASES =====
  if(originalQ.includes("frase") || originalQ.includes("dijo") || originalQ.includes("citas") || originalQ.includes("famoso") || originalQ.includes("lema")){
    return "Frases famosas de Sandino:\n• 'La soberanía no se discute, se defiende con las armas en la mano'\n• 'Solo los que mueren por la patria viven por siempre'\n• 'Un pueblo libre no se vende, se defiende'";
  }

  // ===== LEGADO =====
  if(originalQ.includes("importancia") || originalQ.includes("legado") || originalQ.includes("influyo") || originalQ.includes("aporte") || originalQ.includes("significado")){
    return "Sandino es un símbolo de lucha y resistencia en Nicaragua. Su legado inspiró la Revolución Sandinista (1979) y representa la defensa de la soberanía nacional. El FSLN lleva su nombre.";
  }

  if(originalQ.includes("porque es importante") || (originalQ.includes("por que") && originalQ.includes("importante"))){
    return "Es importante porque defendió la independencia de Nicaragua frente a la intervención extranjera y dejó un ejemplo de resistencia que inspiró a generaciones posteriores en América Latina.";
  }

  // ===== DESPEDIDAS =====
  if(originalQ.includes("gracias") || originalQ.includes("thank")){
    return "¡Con gusto! 😊 Si quieres saber más sobre Sandino, aquí estoy. Pregunta sobre sus padres, su lucha o el Espino Negro.";
  }

  if(originalQ.includes("adios") || originalQ.includes("bye") || originalQ.includes("chao") || originalQ.includes("hasta luego") || originalQ.includes("nos vemos")){
    return "¡Hasta luego! 👋 Recuerda: conocer la historia es entender quiénes somos. Vuelve cuando quieras saber más de Sandino.";
  }

  // ===== VERIFICAR SI LA PREGUNTA ES MUY CORTA =====
  if(originalQ.length < 5){
    return "¿Podrías ser más específic@? Puedes preguntarme sobre:\n• Padres de Sandino\n• Su lucha y resistencia\n• El Pacto del Espino Negro\n• La retirada de los marines\n• Sus ideales y frases\n• Su muerte y legado";
  }

  // ===== DEFAULT CON SUGERENCIAS =====
  return "No entendí muy bien 😅 Prueba con alguna de estas preguntas:\n\n" +
         "• \"¿Quiénes fueron los padres de Sandino?\"\n" +
         "• \"¿Qué fue el Pacto del Espino Negro?\"\n" +
         "• \"¿Cuándo se retiraron los marines?\"\n" +
         "• \"¿Cuáles eran sus ideales?\"\n" +
         "• \"¿Cómo murió Sandino?\"\n" +
         "• \"¿Qué frases famosas dijo?\"";
}

form.addEventListener("submit", e=>{
  e.preventDefault();
  const text = input.value.trim();
  if(!text) return;

  addMsg(text, "user");
  addMsg(answer(text), "bot");
  input.value="";
});

function quickAsk(q){
  addMsg(q, "user");
  addMsg(answer(q), "bot");
}

// saludo inicial (aparece cuando ya está la app visible)
setTimeout(() => {
  addMsg("¡Bienvenido/a! Soy G.E.S.T.A. Pregúntame sobre Augusto C. Sandino: sus padres, lucha, ideales, el Pacto del Espino Negro, la retirada de los marines o su muerte.", "bot");
}, 5100);