import SButton from './SButton'

function Humor({ humor, title, onHumorChange }) {
  return <SButton name={title} onClick={() => onHumorChange(humor)} />
}

export default Humor
