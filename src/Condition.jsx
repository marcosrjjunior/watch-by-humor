import { data } from './data'

function Condition({ condition, humor, onConditionChange }) {
  const options = data[humor]?.options ?? []

  return (
    <select
      name="condition"
      aria-label="Condition"
      value={condition}
      onChange={event => onConditionChange(event.target.value)}
      className="App-margin select"
    >
      <option value="">Select a condition</option>
      {options.map(option => (
        <option value={option} key={option}>
          {data[humor][option].msg}
        </option>
      ))}
    </select>
  )
}

export default Condition
