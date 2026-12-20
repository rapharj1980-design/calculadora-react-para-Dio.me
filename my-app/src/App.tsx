// import { useState } from 'react'
// import Input from './components/input'
// import Button from './components/button'
// import { Container, Content, Row } from './styles'

// const App = () => {
//   const [currentNumber, setCurrentNumber] = useState('0')
//   const [firstNumber, setFirstNumber] = useState('0')
//   const [operation, setOperation] = useState('')

//   const handleAddNumber = (num: string) => {
//     setCurrentNumber((prev) => (prev === '0' ? num : prev + num))
//   }

//   const handleClear = () => {
//     setCurrentNumber('0')
//     setFirstNumber('0')
//     setOperation('')
//   }

//   const handleSum = () => {
//     setFirstNumber(currentNumber)
//     setOperation('+')
//     setCurrentNumber('0')
//   }

//   const handleEquals = () => {
//     if (operation === '+') {
//       const result = Number(firstNumber) + Number(currentNumber)
//       setCurrentNumber(String(result))
//     }
//     setOperation('')
//     setFirstNumber('0')
//   }

//   return (
//     <Container>
//       <Content>
//         <Input value={currentNumber} />
//         <Row>
//           <Button label="7" onClick={() => handleAddNumber('7')} />
//           <Button label="8" onClick={() => handleAddNumber('8')} />
//           <Button label="9" onClick={() => handleAddNumber('9')} />
//           <Button label="/" />
//         </Row>
//         <Row>
//           <Button label="4" onClick={() => handleAddNumber('4')} />
//           <Button label="5" onClick={() => handleAddNumber('5')} />
//           <Button label="6" onClick={() => handleAddNumber('6')} />
//           <Button label="*" />
//         </Row>
//         <Row>
//           <Button label="1" onClick={() => handleAddNumber('1')} />
//           <Button label="2" onClick={() => handleAddNumber('2')} />
//           <Button label="3" onClick={() => handleAddNumber('3')} />
//           <Button label="-" />
//         </Row>
//         <Row>
//           <Button label="0" onClick={() => handleAddNumber('0')} />
//           <Button label="C" onClick={handleClear} />
//           <Button label="=" onClick={handleEquals} />
//           <Button label="+" onClick={handleSum} />
//         </Row>
//       </Content>
//     </Container>
//   )
// }

// export default App
import { useState } from 'react'
import Input from './components/input'
import Button from './components/button'
import { Container, Content, Row } from './styles'

const App = () => {
  const [currentNumber, setCurrentNumber] = useState('0')
  const [firstNumber, setFirstNumber] = useState('0')
  const [operation, setOperation] = useState('')

  const handleAddNumber = (num: string) => {
    setCurrentNumber((prev) =>
      prev === '0' || prev === 'Erro' ? num : prev + num
    )
  }

  const handleClear = () => {
    setCurrentNumber('0')
    setFirstNumber('0')
    setOperation('')
  }

  const handleOperation = (op: string) => {
    setFirstNumber(currentNumber)
    setOperation(op)
    setCurrentNumber('0')
  }

  const handleEquals = () => {
    if (operation === '') return

    const first = Number(firstNumber)
    const second = Number(currentNumber)
    let result = 0

    switch (operation) {
      case '+':
        result = first + second
        break
      case '-':
        result = first - second
        break
      case '*':
        result = first * second
        break
      case '/':
        if (second === 0) {
          setCurrentNumber('Erro')
          setOperation('')
          setFirstNumber('0')
          return
        }
        result = first / second
        break
    }

    setCurrentNumber(String(result))
    setOperation('')
    setFirstNumber('0')
  }

  return (
    <Container>
      <Content>
        <div>numero = {firstNumber}| operador ={operation}|numero = {currentNumber} </div>
        <Input value={currentNumber} />
        <Row>
          {/* <button>oi estou aqui</button> */}
          <Button label="7" onClick={() => handleAddNumber('7')} />
          <Button label="8" onClick={() => handleAddNumber('8')} />
          <Button label="9" onClick={() => handleAddNumber('9')} />
          <Button label="/" onClick={() => handleOperation('/')} />
        </Row>
        <Row>
          <Button label="4" onClick={() => handleAddNumber('4')} />
          <Button label="5" onClick={() => handleAddNumber('5')} />
          <Button label="6" onClick={() => handleAddNumber('6')} />
          <Button label="X" onClick={() => handleOperation('*')} />
        </Row>
        <Row>
          <Button label="1" onClick={() => handleAddNumber('1')} />
          <Button label="2" onClick={() => handleAddNumber('2')} />
          <Button label="3" onClick={() => handleAddNumber('3')} />
          <Button label="-" onClick={() => handleOperation('-')} />
        </Row>
        <Row>
          <Button label="0" onClick={() => handleAddNumber('0')} />
          <Button label="C" onClick={handleClear} />
          <Button label="=" onClick={handleEquals} />
          <Button label="+" onClick={() => handleOperation('+')} />
            </Row>
            <Row> A calculadora é um bom  exercicio para começar</Row>
      </Content>
    </Container>
  )
}

export default App