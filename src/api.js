import { apiKey } from './data'

const API_URL = 'https://api.themoviedb.org/3'

async function request(path, params, signal) {
  const query = new URLSearchParams({
    api_key: apiKey,
    language: 'en-US',
    ...params,
  })
  const response = await fetch(`${API_URL}/${path}?${query}`, { signal })

  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}`)
  }

  return response.json()
}

// The en-CA locale formats dates as YYYY-MM-DD.
const formatDate = date => date.toLocaleDateString('en-CA')

export function fetchTitles({ type, genres, page }, signal) {
  const sevenMonthsAgo = new Date()
  sevenMonthsAgo.setMonth(sevenMonthsAgo.getMonth() - 7)
  const nextWeek = new Date()
  nextWeek.setDate(nextWeek.getDate() + 7)

  return request(
    `discover/${type}`,
    {
      with_original_language: 'en',
      sort_by: 'popularity.desc',
      include_adult: false,
      include_video: true,
      with_genres: genres,
      page,
      'primary_release_date.lte': formatDate(nextWeek),
      'primary_release_date.gte': formatDate(sevenMonthsAgo),
    },
    signal,
  )
}

export function fetchTitle({ type, id }, signal) {
  return request(`${type}/${id}`, {}, signal)
}
