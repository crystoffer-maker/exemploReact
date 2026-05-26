const URL_BASE = 'https://rickandmortyapi.com/api'

export async function getCharacter() {
    //https://rickandmortyapi.com/api/character
    const url = URL_BASE + '/character'

    // await fetch
    const response = await fetch(url)

    if (!response.ok) {
        throw new Error('Deu ruim')
    }

    const data = await response.json()

    return data.results
}