import './TitleItem.css'
import { genres } from './data'
import noImage from './no-image.png'

function TitleItem({ title, showModal }) {
  const name = title.original_name || title.title
  const image = title.poster_path
    ? `https://image.tmdb.org/t/p/w300_and_h450_bestv2${title.poster_path}`
    : noImage
  const genreNames = title.genre_ids
    .map(id => genres[id])
    .filter(Boolean)
    .join(', ')

  return (
    <div className="TitleItem">
      <button
        type="button"
        className="poster-button"
        onClick={() => showModal(title)}
      >
        <img className="poster" alt={name} src={image} />
      </button>
      <h1>{name}</h1>
      <p>
        <span className="btn">{title.vote_average}</span>
      </p>
      <hr />
      <p>{genreNames}</p>
    </div>
  )
}

export default TitleItem
