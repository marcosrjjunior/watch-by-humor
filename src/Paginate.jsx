import SButton from './SButton'

function Paginate({ page, onPageChange }) {
  return (
    <div>
      {page > 1 && (
        <SButton name="Previous" onClick={() => onPageChange(page - 1)} />
      )}
      <SButton name="Next" onClick={() => onPageChange(page + 1)} />
    </div>
  )
}

export default Paginate
