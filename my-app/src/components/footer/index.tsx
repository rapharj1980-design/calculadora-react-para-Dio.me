import { FooterContainer } from './styles'

interface FooterProps {
  text: string
}

const Footer = ({ text }: FooterProps) => {
  return <FooterContainer>{text}</FooterContainer>
}

export default Footer