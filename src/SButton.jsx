import './SButton.css'

function SButton({ onClick, name, size = '', type = 'button' }) {
  return (
    <button type={type} className={`SButton ${size}`} onClick={onClick}>
      {name}
    </button>
  )
}

export default SButton
