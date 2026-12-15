import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import App from './App'

const movie = {
  id: 1,
  title: 'Test Movie',
  genre_ids: [878, 28],
  vote_average: 7.5,
  poster_path: null,
}

afterEach(() => vi.unstubAllGlobals())

it('searches by mood, paginates and opens the details', async () => {
  const fetchMock = vi.fn(async url => ({
    ok: true,
    json: async () =>
      url.includes('/discover/')
        ? { results: [movie] }
        : { ...movie, overview: 'A test overview', imdb_id: 'tt1' },
  }))
  vi.stubGlobal('fetch', fetchMock)
  render(<App />)

  fireEvent.click(screen.getByRole('button', { name: 'Bad' }))
  fireEvent.change(screen.getByLabelText('Condition'), {
    target: { value: 'yes' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Search' }))

  expect(await screen.findByText('Test Movie')).toBeTruthy()
  expect(screen.getByText('Science Fiction, Action')).toBeTruthy()

  const url = new URL(fetchMock.mock.calls[0][0])
  expect(url.pathname).toBe('/3/discover/movie')
  expect(url.searchParams.get('with_genres')).toBe('878')
  expect(url.searchParams.get('primary_release_date.gte')).toMatch(
    /^\d{4}-\d{2}-\d{2}$/,
  )

  fireEvent.click(screen.getByRole('button', { name: 'Next' }))
  expect(new URL(fetchMock.mock.lastCall[0]).searchParams.get('page')).toBe('2')

  fireEvent.click(screen.getByRole('button', { name: 'Test Movie' }))
  expect(await screen.findByText('A test overview')).toBeTruthy()

  fireEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(screen.queryByText('A test overview')).toBeNull()
})
