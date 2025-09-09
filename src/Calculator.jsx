import { useState } from 'react'
import { evaluate } from 'mathjs'
export const numbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

const rows = [
  ['7', '8', '9'],
  ['4', '5', '6'],
  ['1', '2', '3'],
  ['0']
]

export const operations = ['+', '-', '*', '÷']

export const equalSign = '='

export const Calculator = () => {
  const [inputValue, setInputValue] = useState('')

  const handleClick = (value) => setInputValue(inputValue.concat(value))

  return (
    <section>
      <h1>Calculator</h1>
      <input type='text' value={inputValue} readOnly />
      <div role='grid'>
        {
        rows.map((row, idx) => (
          <div role='row' key={idx}>
            {row.map(number => (
              <button key={number} onClick={() => handleClick(number)}>
                {number}
              </button>
            ))}
          </div>
        ))
      }
        {
        operations.map(operator => (
          <button key={operator} onClick={() => handleClick(operator)}>{operator}</button>
        ))
      }

        <button onClick={() => setInputValue(evaluate(inputValue))}>{equalSign}</button>
      </div>
    </section>
  )
}
