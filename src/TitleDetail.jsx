import { useEffect, useState } from 'react'
import './TitleDetail.css'
import { fetchTitle } from './api'
import noImage from './no-image.png'
import imdbIcon from './imdb.png'

function TitleDetail({ title, type, closeModal }) {
  const [data, setData] = useState({})
  const { id } = title

  useEffect(() => {
    const controller = new AbortController()

    fetchTitle({ type, id }, controller.signal)
      .then(setData)
      .catch(error => {
        if (!controller.signal.aborted) console.error(error)
      })

    return () => controller.abort()
  }, [type, id])

  const name = data.original_name || data.title
  const image = data.poster_path
    ? `https://image.tmdb.org/t/p/w300_and_h450_bestv2${data.poster_path}`
    : noImage

  return (
    <div className="modal TitleDetail see-modal">
      <button
        type="button"
        className="modal-bg"
        aria-label="Close details"
        tabIndex={-1}
        onClick={closeModal}
      />
      <div className="modal-inner">
        <button
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={closeModal}
        />
        <div>
          <img className="poster" alt={name ?? ''} src={image} />
        </div>
        <div className="content">
          <h3>{name}</h3>
          <div>
            <small>{data.vote_average}</small>
            {type === 'tv' && data.homepage && (
              <a href={data.homepage} target="_blank" rel="noopener noreferrer">
                Homepage
              </a>
            )}
            {type === 'movie' && data.imdb_id && (
              <a
                href={`https://www.imdb.com/title/${data.imdb_id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img className="imdb" alt="View on IMDb" src={imdbIcon} />
              </a>
            )}
          </div>
          <p className="overview">{data.overview}</p>
          {type === 'tv' && (
            <p>Seasons: {data.seasons?.at(-1)?.season_number}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default TitleDetail
