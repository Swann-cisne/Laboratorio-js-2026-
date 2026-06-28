/* Captura de datos del usuario */
let userName = prompt("Por favor, ingresa tu nombre:");
let userQuestion = prompt("¿Qué deseas consultar con el destino?:");

/* Saludo condicional con operador ternario */
userName ? console.log(`¡Un saludo, ${userName}!`) : console.log("¡Hola, viajero misterioso!");

/* Impresión del contexto */
console.log(`${userName ? userName : "El usuario"} ha preguntado: ${userQuestion}`);

/* Generación de aleatoriedad lógica */
/*Cambié el multiplicador a 9 para que ahora la cuenta llegue del 0 al 8*/
let randomNumber = Math.floor(Math.random() * 9); 
let eightBall = "";

/* Control de flujo */
switch(randomNumber) {
  case 0:
    eightBall = "Eso es completamente seguro.";
    break;
  case 1:
    eightBall = "Es decididamente que sí.";
    break;
  case 2:
    /* prueba */
    eightBall = "El panorama es brumoso, intenta de nuevo.";
    break; 
  case 3:
    eightBall = "No puedo predecirlo en este instante.";
    break;
  case 4:
    eightBall = "No cuentes con ello.";
    break;
  case 5:
    eightBall = "Mis fuentes internas me dicen que no.";
    break;
  case 6:
    eightBall = "Las probabilidades son muy altas.";
    break;
  case 7:
    eightBall = "Todas las señales apuntan a que sí.";
    break;
  case 8:
    /*prueba.*/
    eightBall = "Dios tiene la respuesta";
    break;
}

console.log(`La Bola Mágica 8 dictamina: ${eightBall}`);