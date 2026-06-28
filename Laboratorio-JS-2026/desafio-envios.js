/*PROYECTO INTEGRADOR
  SISTEMA DE ENVIOS DE SAL */

function calcularEnvioEconomico(peso) {
  let costoTerrestreBase = 20.00;
  let costoPorLibra = 0;

  /* Envio Terrestre */
  if (peso <= 2) {
    costoPorLibra = 1.50;
  } else if (peso > 2 && peso <= 6) {
    costoPorLibra = 3.00;
  } else if (peso > 6 && peso <= 10) {
    costoPorLibra = 4.00;
  } else {
    costoPorLibra = 4.75;
  }

  let costoTerrestreTotal = costoTerrestreBase + (peso * costoPorLibra);

  /*Envio Premium*/
  let costoPremium = 125.00;

  /* Envio con Drones */
  /* El dron solo multiplica el peso por el triple de la tarifa por libra, sin la base de $20*/
  let costoDron = peso * (costoPorLibra * 3); 

  /* METODO MAS BARATO */
  console.log(`--- Análisis para un paquete de ${peso} libras ---`);
  console.log(`Costo Terrestre: $${costoTerrestreTotal.toFixed(2)}`);
  console.log(`Costo Premium: $${costoPremium.toFixed(2)}`);
  console.log(`Costo Dron: $${costoDron.toFixed(2)}`);

  if (costoTerrestreTotal < costoPremium && costoTerrestreTotal < costoDron) {
    console.log(`La opción recomendada es: Envío Terrestre Estándar ($${costoTerrestreTotal.toFixed(2)})\n`);
  } else if (costoDron < costoTerrestreTotal && costoDron < costoPremium) {
    console.log(`La opción recomendada es: Envío con Drones ($${costoDron.toFixed(2)})\n`);
  } else {
    console.log(`La opción recomendada es: Envío Terrestre Premium ($${costoPremium.toFixed(2)})\n`);
  }
}

/*Pruebas*/
calcularEnvioEconomico(4.8);
calcularEnvioEconomico(15.2);
calcularEnvioEconomico(0.5); /* Prueba extra para probar tarifa con drones*/ 