import { useEffect, useState } from 'react'
import './App.css'
import { fetchTitles } from './api'
import Condition from './Condition'
import { data } from './data'
import Humor from './Humor'
import Paginate from './Paginate'
import SButton from './SButton'
import Title from './Title'
import TitleDetail from './TitleDetail'

const humors = [
  { humor: 'bad', title: 'Bad' },
  { humor: 'excited', title: 'Excited' },
  { humor: 'lazy', title: 'Lazy' },
  { humor: 'inLove', title: 'In Love' },
  { humor: 'angry', title: 'Angry' },
]

function App() {
  const [humor, setHumor] = useState('')
  const [condition, setCondition] = useState('')
  const [type, setType] = useState('movie')
  const [search, setSearch] = useState(null)
  const [list, setList] = useState([])
  const [currentTitle, setCurrentTitle] = useState(null)

  useEffect(() => {
    if (!search) return undefined

    const controller = new AbortController()

    fetchTitles(search, controller.signal)
      .then(({ results }) => {
        if (results.length > 0) setList(results)
      })
      .catch(error => {
        if (!controller.signal.aborted) console.error(error)
      })

    return () => controller.abort()
  }, [search])

  const resetResults = () => {
    setSearch(null)
    setList([])
  }

  const handleHumorChange = value => {
    setHumor(value)
    setCondition('')
    resetResults()
  }

  const handleConditionChange = value => {
    setCondition(value)
    resetResults()
  }

  const handleTypeChange = event => {
    setType(event.target.value)
    resetResults()
  }

  const handleSubmit = event => {
    event.preventDefault()
    setSearch({ type, genres: data[humor][condition].genres, page: 1 })
  }

  return (
    <div className="App">
      <div className="App-header">
        <h2>Select your mood</h2>
        <div>
          {humors.map(item => (
            <Humor
              key={item.humor}
              {...item}
              onHumorChange={handleHumorChange}
            />
          ))}
        </div>
      </div>

      {humor && (
        <form onSubmit={handleSubmit}>
          <p className="App-intro">
            <small>Select your options</small>
          </p>

          <div>
            <select
              name="type"
              aria-label="Type"
              value={type}
              onChange={handleTypeChange}
              className="App-margin select"
            >
              <option value="">Select a type</option>
              <option value="movie">Movies</option>
              <option value="tv">TV Series</option>
            </select>
          </div>
          <div>
            <Condition
              condition={condition}
              humor={humor}
              onConditionChange={handleConditionChange}
            />
          </div>

          {condition && type && (
            <SButton type="submit" name="Search" size="small" />
          )}
        </form>
      )}

      {search && list.length > 0 && (
        <Paginate
          page={search.page}
          onPageChange={page => setSearch({ ...search, page })}
        />
      )}

      {currentTitle && (
        <TitleDetail
          title={currentTitle}
          type={type}
          closeModal={() => setCurrentTitle(null)}
        />
      )}

      <Title titles={list} showModal={setCurrentTitle} />
    </div>
  )
}

export default App
