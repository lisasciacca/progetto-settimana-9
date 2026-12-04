// Unico punto del progetto in cui si leggono URL, chiave e token (vedi .env.example).
const OMDB_URL = 'https://www.omdbapi.com/' // https: in http il browser blocca la richiesta su un sito pubblicato

// URLSearchParams codifica spazi e caratteri speciali: { s: 'step up' } diventa s=step+up
export const omdbUrl = (params) =>
  `${OMDB_URL}?${new URLSearchParams({ apikey: import.meta.env.VITE_OMDB_KEY, ...params })}`

export const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/'

export const authHeaders = () => ({
  Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
})

// OMDb risponde 200 anche quando non trova nulla: l'errore è nel campo Response
export const checkOmdb = (data) => {
  if (data.Response === 'False') throw new Error(data.Error)
  return data
}
