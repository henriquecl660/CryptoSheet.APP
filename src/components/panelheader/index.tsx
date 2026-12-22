import { Link, useNavigate } from 'react-router-dom'
import {AuthContext} from '../../contexts/authContext'
import { useContext } from "react"


export function PanelHeader(){

    const navigate = useNavigate();

    async function handleLogout(){
        let {handleInfoUser } = useContext(AuthContext)
        handleInfoUser({
            name: ``,
            uuid: ``,
            accessToken: ``,
            refreshToken: ``,
            signed: false
        })
    }

    return(
        <div className='max-2xl mx-3 my-3 items-center flex h-12 bg-red-500 rounded-lg text-black font-bold gap-4 px-4'>
            <Link to="/changePassword">
                Alterar Senha
            </Link>
            <Link to="/sheetData">
                Dados da planilha
            </Link>
            <Link to="/insertSheet">
                Inserir planilha
            </Link>

            <button className='ml-auto' onClick={() => {handleLogout(), navigate(`/`)}}>
                Sair da conta
            </button>
        </div>
    )
}