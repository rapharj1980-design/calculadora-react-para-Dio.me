import { ButtonContainer } from './styles'

interface ButtonProps {
  label: string
  onClick?: () => void
}

const Button = ({ label, onClick }: ButtonProps) => {
  return <ButtonContainer onClick={onClick}>{label}</ButtonContainer>
}

export default Button