import { InputContainer } from './styles'

interface InputProps {
  value: string
}

const Input = ({ value }: InputProps) => {
  return <InputContainer>{value}</InputContainer>
}

export default Input