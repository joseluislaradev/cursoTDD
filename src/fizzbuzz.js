/*
Escribir una funcion que al pasarle un numero:
- Devuelva "fizz" si el numero es multiplo por 3
- Devuelva "buzz" si el numero es multiplo por 5
- Devuelva "fizzbuzz" si el numero es multiplo por 3 y 5
- Devuelva el numero si no es multiplo ni por 3 ni por 5
*/

export const fizzbuzz = (num) => {
  if (typeof num !== 'number') throw new Error('Input debe ser un numero')
  if (Number.isNaN(num)) throw new Error('Input debe ser un numero')

  const multiplies = {
    3: 'fizz',
    5: 'buzz'
  }

  let output = ''

  Object.entries(multiplies).forEach(([multiplier, word]) => {
    if (num % multiplier === 0) {
      output += word
    }
  })

  return output || num
}
