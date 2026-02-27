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

function addMsg(text, who){
  const p = document.createElement("p");
  p.textContent = (who === "user" ? "Tú: " : "Bot: ") + text;
  chat.appendChild(p);
  chat.scrollTop = chat.scrollHeight;
}

function answer(q){
  q = q.toLowerCase();

  // ===== SALUDOS =====
  if(q.includes("hola") || q.includes("buenas")){
    return "¡Hola! Soy G.E.S.T.A. 😊 Puedo ayudarte con datos sobre Sandino: Espino Negro, retirada final, ideales, lucha y más.";
  }

  if(q.includes("como estas") || q.includes("que tal")){
    return "¡Estoy listo para ayudarte! 💪 Pregúntame sobre Sandino o la historia de Nicaragua.";
  }

  // ===== IDENTIDAD =====
  if(q.includes("quien") || q.includes("sandino")){
    return "Augusto C. Sandino fue el líder de la resistencia contra la intervención estadounidense en Nicaragua. Se le conoce como el “General de Hombres Libres”.";
  }

  if(q.includes("nombre completo")){
    return "Su nombre completo era Augusto Nicolás Calderón Sandino.";
  }

  if(q.includes("cuando nacio")){
    return "Sandino nació el 18 de mayo de 1895 en Niquinohomo, Nicaragua.";
  }

  if(q.includes("donde nacio")){
    return "Sandino nació en Niquinohomo, en el departamento de Masaya, Nicaragua.";
  }

  // ===== LUCHA Y GUERRA =====
  if(q.includes("lucha") || q.includes("resistencia")){
    return "Sandino lideró una guerrilla contra la ocupación estadounidense, defendiendo la soberanía nacional de Nicaragua.";
  }

  if(q.includes("ejercito") || q.includes("e d s n")){
    return "Sandino fundó el Ejército Defensor de la Soberanía Nacional (EDSN), con el que combatió a las fuerzas extranjeras.";
  }

  if(q.includes("marines") || q.includes("tropas")){
    return "Los marines estadounidenses ocuparon Nicaragua, pero la resistencia liderada por Sandino fue clave para su retirada.";
  }

  // ===== ESPINO NEGRO =====
  if(q.includes("espino")){
    return "Sandino rechazó el Pacto del Espino Negro porque consideró que no garantizaba la soberanía nacional ni resolvía la intervención extranjera.";
  }

  if(q.includes("pacto")){
    return "El Pacto del Espino Negro fue un acuerdo que buscaba poner fin al conflicto, pero Sandino lo rechazó por considerarlo injusto para Nicaragua.";
  }

  // ===== RETIRADA =====
  if(q.includes("retirada") || q.includes("marines se fueron")){
    return "La resistencia constante de Sandino influyó en el retiro de las tropas estadounidenses. La retirada final ocurrió en 1933.";
  }

  if(q.includes("1933")){
    return "En 1933 se concretó la retirada de las tropas estadounidenses de Nicaragua, en parte gracias a la lucha de Sandino.";
  }

  // ===== IDEALES =====
  if(q.includes("ideales") || q.includes("pensamiento")){
    return "Sandino defendía la soberanía, la dignidad nacional, la justicia social y la independencia de Nicaragua.";
  }

  if(q.includes("soberania")){
    return "Para Sandino, la soberanía significaba que Nicaragua debía gobernarse sin intervención extranjera.";
  }

  // ===== MUERTE =====
  if(q.includes("muerte") || q.includes("murio") || q.includes("asesinado")){
    return "Sandino fue asesinado el 21 de febrero de 1934 tras asistir a una reunión en Managua.";
  }

  if(q.includes("quien lo mato")){
    return "Sandino fue asesinado por órdenes del régimen de Anastasio Somoza García.";
  }

  // ===== FRASES =====
  if(q.includes("frase") || q.includes("dijo")){
    return "Una frase famosa de Sandino es: “La soberanía no se discute, se defiende con las armas en la mano”.";
  }

  // ===== LEGADO =====
  if(q.includes("importancia") || q.includes("legado")){
    return "Sandino es un símbolo de lucha y resistencia en Nicaragua. Su legado representa la defensa de la soberanía nacional.";
  }

  if(q.includes("porque es importante")){
    return "Es importante porque defendió la independencia de Nicaragua frente a la intervención extranjera y dejó un ejemplo de resistencia.";
  }

  // ===== DESPEDIDAS =====
  if(q.includes("gracias")){
    return "¡Con gusto! 😊 Si quieres saber más sobre Sandino, aquí estoy.";
  }

  if(q.includes("adios") || q.includes("bye")){
    return "¡Hasta luego! 👋 Recuerda: conocer la historia es entender quiénes somos.";
  }

  // ===== DEFAULT =====
  return "No entendí muy bien 😅 Prueba con: “Sandino”, “Espino Negro”, “retirada”, “ideales”, “muerte”.";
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
addMsg("¡Bienvenido/a! Soy G.E.S.T.A. Pregúntame sobre Augusto C. Sandino (ej: “retirada final”, “Espino Negro”).", "bot");
