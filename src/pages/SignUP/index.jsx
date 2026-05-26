import { useState } from 'react'
import './style.css'

function SignUP() {
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    function handleSubmit (event){
        event.preventDefault();
        console.log(nome, email, senha)
    }
    return (

        //variaveis
        //funções


        <>
            <h2>Criar conta</h2>

            <label>User</label>
            <input
                type="text"
                value={nome}
                onChange={(event) => setNome(event.target.value)}
            />
            <br />
            <form onSubmit={handleSubmit}>
                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <br />
                <label>Senha</label>
                <input
                    type="password"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />
                <br />
                

                <button type="submit">Cadastrar</button>


            </form>
        </>

    )
}

export default SignUP