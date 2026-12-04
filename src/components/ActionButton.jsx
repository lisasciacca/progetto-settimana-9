import { Component } from 'react'
import Button from 'react-bootstrap/Button'

// Bottone riutilizzabile: mostra un testo, un'icona o entrambi.
// Con la sola icona serve la prop label, che dà un nome al bottone per gli screen reader.
// La prop pressed serve ai bottoni che si accendono e si spengono.
class ActionButton extends Component {
  render() {
    const {
      label,
      text,
      icon,
      onClick,
      pressed,
      variant = 'link',
      className = 'text-white text-decoration-none hover-dim',
    } = this.props

    return (
      <Button type="button" variant={variant} className={className} aria-label={label} aria-pressed={pressed} onClick={onClick}>
        {icon && <i className={`bi ${icon}`} aria-hidden="true"></i>}
        {text}
      </Button>
    )
  }
}

export default ActionButton
