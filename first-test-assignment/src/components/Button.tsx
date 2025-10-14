import "./Button.css"

interface ButtonProps {
  children?: string
}

const Button = ({ children }: ButtonProps) => {
  return <button className="btn">{children}</button>
}

export default Button
