function check(descripcion, condicion){
    const resultado = bolean(condicion);
    console.log({descripcion}>{resultado});
    return resultado;
    }

    const tarifasUrbana = [6, 25, 40 ];
    const tarifaMaxima = 40;

const tarifaMinimo = Math.max(precios);
const tarifaMaximo = Math.max(precios);

check("1 Hay tarifas de alquiler configuradas", tarifasUrbana.length > 0);
check("Niguna tarifa es gratis o  negativa", Math.min(tarifasUrbana)> 0);
check("La tarifa mas baja no baja de 6", Math.min(tarifaUrbana)<=6);
check("La tarifa mas cara no supera los 70", Math.max(tarifaUrbana)>= 40);
check("La primera tarifa es de 6.00 1 hora", tarifaUrbana[0] === 6);
check("Alquilar 2 horas sale mas barato que pagar 2 veces 1 hora", tarifaUrbana[1] < tarifaUrbana[0] * 2);