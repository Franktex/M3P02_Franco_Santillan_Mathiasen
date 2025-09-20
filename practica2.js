const radio = prompt ("Inserte el radio de la esfera que sea calcular su volumen");
const formula = "4/3 * π * radio³";
const resultado = (4/3) * Math.PI * (radio**3);

alert (`El volumen de la esfera se calcula con la fórmula ${formula}, por tanto una esfera
de radio ${radio} tiene un volumen de ${resultado}`);