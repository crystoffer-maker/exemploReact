import { Link } from 'react-router-dom';
import './style.css';
import { useEffect, useState } from 'react';
import { getCharacter } from '../../api/rickAndMorty';
import Card from '../../components/Card';

function Home() {
    //loading - existe quando requisita algo para algo externo
    const [carregando, setCarregando] = useState(true)
    const [personagens, setPersonagens] = useState([])


    useEffect(() => {
         async function carregar() {
            const dados =  await getCharacter()
            setPersonagens(dados)
            setCarregando(false)
        }
        //variavel = [ ] espaço na memomria
        //arrey    = [ |  |  |] uma variavel com varios espaços dividido da memoria
        //           [0| 1| 2|]
        carregar()
    }, [])
    if (carregando) {
        return (
            <>CARREGANDO . . . . . . . . .  . . . . .  . . . . . .</>
        )
    }
    return (
        <div className='home page'>
            <h2 className='titulo-lista'>Personagens- Rick and Morty</h2>

            <div className='lista-personagens'>
              {personagens.map((personagem) => (
                 <Card personagem={personagem}/>
              ))}
            </div>
        </div>
    )
}

export default Home