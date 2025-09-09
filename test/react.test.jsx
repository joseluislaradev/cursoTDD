import { describe, it, afterEach, expect } from 'vitest'
import { render, screen, cleanup, fireEvent } from '@testing-library/react'
import { Calculator, numbers, operations, equalSign } from '../src/Calculator.jsx'

// La libreria de testing library nos permite renderizar componentes y hacer aserciones sobre ellos facilmente
// una asercion es una validacion, por ejemplo validar que un texto este en pantalla

// La libreria de fireEvent nos permite simular eventos del DOM como click, change, etc
// Hay otra que hace exactamente lo que hace el usuario que se llama userEvent, pero es mas pesada y para este caso no es necesario
// Pero esta es mejor porque es practicamente como lo hace el usuario, ya que firevent no simula todo el comportamiento del usuario porque solo dispara el evento, pero no hace cosas como focus, blur, etc

describe('Calculator', () => {
  afterEach(() => {
    cleanup() // Limpia el DOM despues de cada prueba para evitar interferencias entre pruebas, esto porque los componentes ya renderizados por una prueba se quedan en el DOM
  })

  it('should render', () => {
    render(<Calculator />)
  })

  it('should render title correctly', () => {
    render(<Calculator />)
    screen.getByText('Calculator') // FUncion de la liberetia de testing library para obtener algo que este en pantalla
  })

  it('should render numbers', () => {
    render(<Calculator />)
    numbers.forEach(number => screen.getByText(number))
  })

  it('should render 4 rows', () => {
    render(<Calculator />)

    const rows = screen.getAllByRole('row') // Obtener todos los elementos con el rol de fila
    expect(rows).toHaveLength(4) // Validar que haya 4 filas (se usa con tohaveLength para validar la longitud de un array)
  })

  it('should render operations', () => {
    render(<Calculator />)
    operations.forEach(operator => {
      screen.getByText(operator)
    })
  })

  it('should render a input', () => {
    render(<Calculator />)

    screen.getByRole('textbox') // CUando solo ahy un  input se pone este rol auto, auque podriamos optenerlo de otra smneras como atributos specificos o nombre
  })

  it('should to show a user input after clicking a number', () => {
    render(<Calculator />)
    const number = screen.getByText('7')
    fireEvent.click(number) // FireEvent simula eventos del DOM como click, change, etc
    const input = screen.getByRole('textbox')
    expect(input.value).toBe('7') // Validar que el valor del input sea 7
  })

  it('should to show a user input after clicking several number', () => {
    render(<Calculator />)

    const number = screen.getByText('7')
    fireEvent.click(number) // FireEvent simula eventos del DOM como click, change, etc

    const number2 = screen.getByText('8')
    fireEvent.click(number2)

    const number3 = screen.getByText('9')
    fireEvent.click(number3)

    const input = screen.getByRole('textbox')
    expect(input.value).toBe('789') // Validar que el valor del input sea 789
  })

  it('should show user input after clicking numbers and operations', () => {
    render(<Calculator />)

    const number = screen.getByText('7')
    fireEvent.click(number) // FireEvent simula eventos del DOM como click, change, etc

    const number2 = screen.getByText('8')
    fireEvent.click(number2)

    const operation = screen.getByText('+')
    fireEvent.click(operation)

    const number3 = screen.getByText('9')
    fireEvent.click(number3)

    const input = screen.getByRole('textbox')
    expect(input.value).toBe('78+9') // Validar que el valor del input sea 78+9
  })

  it('show calculation when user clicks on =', () => {
    render(<Calculator />)

    const number = screen.getByText('7')
    fireEvent.click(number) // FireEvent simula eventos del DOM como click, change, etc

    const operation = screen.getByText('*')
    fireEvent.click(operation)

    const number2 = screen.getByText('9')
    fireEvent.click(number2)

    const equal = screen.getByText(equalSign)
    fireEvent.click(equal)

    const input = screen.getByRole('textbox')
    expect(input.value).toBe('63') // Validar que el valor del input sea 63
  })
})
