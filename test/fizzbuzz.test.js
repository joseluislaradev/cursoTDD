import { describe, expect, it } from 'vitest'
import { fizzbuzz } from '../src/fizzbuzz'

/* describe se usa para agrupar pruebas relacionadas (por ejemplo, pruebas de la funcion fizzbuzz)
it se usa para definir una prueba individual
expect se usa para hacer afirmaciones sobre el comportamiento esperado de la funcion
*/

describe('fizzbuzz', () => {
  // ESte test se apago posterioemnte porque se volvio redundante, debemos quitar etst que ya no nos sirvan
  // it('should be a function', () => {
  //   expect(typeof fizzbuzz).toBe('function')
  // })

  it('should throw an error if not number is provided as parameter', () => {
    expect(() => fizzbuzz()).toThrow() // Se pone un un callback porque si no lo ponemos se ejecuta la funcion y no es lo que queremos, queremos que se lance el error
  })

  it('should throw an specific error if not a number is provided as parameter', () => {
    expect(() => fizzbuzz()).toThrow(/numero/) // Con /numero/ indicamos que el error debe de contener la palabra pero no importa lo demas, podemos poner comillas dobles y adentro escribir el error exacto
  })

  it('should throw an specific error if not a number is provided', () => {
    expect(() => fizzbuzz(NaN)).toThrow('Input debe ser un numero')
  })

  it('should return 1 if number is 1', () => {
    expect(fizzbuzz(1)).toBe(1) // toBe indica que la ejecucion de la funcion debe devolver 1
  })

  it('should return  if number is 2', () => {
    expect(fizzbuzz(2)).toBe(2) // toBe indica que la ejecucion de la funcion debe devolver 2
  })

  it('should return fizz if number is 3', () => {
    expect(fizzbuzz(3)).toBe('fizz')
  })

  it('should return fizz if number provided is multiple of 3', () => {
    expect(fizzbuzz(6)).toBe('fizz')
    expect(fizzbuzz(9)).toBe('fizz')
    expect(fizzbuzz(27)).toBe('fizz')
    expect(fizzbuzz(81)).toBe('fizz')
  })

  // ESte test se equito porque ya estaba cubierto por algun otro, no es util
  // it('should return fizz if number is 4', () => {
  //   expect(fizzbuzz(4)).toBe(4)
  // })

  it('should return fizz if number is 5', () => {
    expect(fizzbuzz(5)).toBe('buzz')
  })

  it('should return buzz if number is multiple of 5', () => {
    expect(fizzbuzz(5)).toBe('buzz')
    expect(fizzbuzz(10)).toBe('buzz')
    expect(fizzbuzz(20)).toBe('buzz')
    expect(fizzbuzz(25)).toBe('buzz')
  })

  it('should return fizzbuzz if number is multiple of 3 and 5', () => {
    expect(fizzbuzz(15)).toBe('fizzbuzz')
    expect(fizzbuzz(30)).toBe('fizzbuzz')
    expect(fizzbuzz(45)).toBe('fizzbuzz')
    expect(fizzbuzz(60)).toBe('fizzbuzz')
  })
})
