
export function addTwoNumbers(/*aqui tambien va código*/){
  console.log("Código que sirve para sumar dos números, pueden ser negativos o positivos")

  const numero1 = Number(prompt("Ingresa el primer número: \n"))
  const numero2 = Number(prompt("Ingresa el segundo número: \n"))
  const suma = (numero1 + numero2)

  console.log(`El primer número a sumar es: ${numero1}, el segundo número a sumar es: ${numero2} y el resultado de la suma es: ${suma}`)

}

console.log("este codigo es para una calculadora completa :)")

const option = +prompt("seleciona una opcion: \n 1. Sumar \n 2. Restar \n 3. Multiplicar \n 4. Dividir");
switch(option)
{
case 1:
    console.log("Eligió la opcion de Suma!!");

  const num1 = +prompt("ingresa el primer numero a sumar: ")
  const num2 = +prompt("ingresa el otro numero a sumar: ")
  const suma = (num1 + num2);

  console.log(`El resultado de la suma es: ${suma}`);
  break;

  case 2:
    console.log("Eligió la opcion de Resta!!")
    const N1 = +prompt("ingresa el numero: ");
  const N2 = +prompt("ingresa el numero que le quieres restar: ");
  const Resta = (N1 + N2);
   
  console.log(`El resultado de la resta es: ${Resta}`);
  break;

  case 3: 
    console.log("Eligió la opcion de Multiplicación!!")
    
    const one = +prompt("Ingresa el primer numero: ");
    const two = +prompt("ingresa el numero por el que quieres multiplicar: ");


    const Multiplicacion = (one * two);

    console.log(`El resultado de la divicion es: ${Multiplicacion}`);
    break;

    case 4:
      console.log("Eligió la opcion de Divicion!!")
    
    const uno = +prompt("Ingresa el primer numero: ");
    const dos = +prompt("ingresa el numero que le quieres dividir: ")

    const division = (uno / dos);

    console.log(`El resultado de la divicion es: ${division}`);
    break;






}