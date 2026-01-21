//creo mi funcion, entra grados celsiues

function convertirAFarenheit(celsius){
  return(celsius * 9/5) + 32;
}

//pregunto al usuario los grados

let celsius = Number(prompt("Dame la temperatura en grados celsius: "));

//conversion

let Farenheit = convertirAFarenheit(celsius);

//dame el resultado

alert("los grados celsius es: " + celsius + " y su grado F es: " + Farenheit);