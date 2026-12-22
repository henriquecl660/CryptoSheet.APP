import { Container } from "../../components/container"
import { Link, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { Input } from '../../components/input'
import { useForm } from "react-hook-form"
import z from 'zod';
import {zodResolver} from '@hookform/resolvers/zod'
import {Post} from '../../services/apiConnection'
import * as userLogin from "../../models/request/login"
import {AuthContext} from '../../contexts/authContext'
import { useContext } from "react"
import { toast } from "react-toastify"
import { userData } from "../../models/userData"

const cryptoSheetApiLink = import.meta.env.VITE_CRYPTO_API_URL;

const schema = z.object({
  userName: z.string().nonempty("O campo nome do usuário é obrigatório"),
  password: z.string().nonempty("O campo senha é obrigatório")
})

type FormData = z.infer<typeof schema>

export function Login() {
  const {handleInfoUser} = useContext(AuthContext)
  const {register, handleSubmit, formState: {errors}} = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange"
  })

  const navigate = useNavigate();

  async function onSubmit(data: FormData) {
    const loginData:userLogin.default = {
      name: data.userName,
      password: data.password
    }
    var returnData = await Post(cryptoSheetApiLink, `/Login`, loginData)
    if(returnData?.status == 400 || returnData?.status == 401 ) toast.error(`${returnData?.data?.errors}`)
    if(returnData?.data?.name == data.userName ){
      const userData:userData = {
          name: returnData?.data?.name,
          uuid: returnData?.data?.uuid,
          accessToken:returnData?.data?.tokens?.accessToken,
          refreshToken: returnData?.data?.tokens?.refreshToken,
          signed: true
      }
      localStorage.setItem('user', JSON.stringify(userData))
      navigate(`/sheetData`, {replace: true})
    }
  }

  return (
      <Container>
        <div className="w-100 mx-auto min-h-screen flex justify-center items-center flex-col gap-4">
          <Link to='/' className="mb-6 max-w-sm">
            <img
              src={logo}
              alt="Logo do site"
              height={16}
              width={88}
            />
          </Link>

          <form
            className="bg-white max-w-x1 w-full rounded-lg p-4"
            onSubmit={handleSubmit(onSubmit)}
          >
           <div className="mb-3">
            <Input
              type="text" 
              placeholder= "Digite seu nome de usuário..."
              name="userName" 
              error={errors.userName?.message}
              register={register}
            />
            </div>
            <div className="mb-3">
             <Input 
              type="password"
              placeholder="Digite sua senha..."
              name="password"
              error={errors.password?.message}
              register={register}
             />
            </div>

            <button type="submit" className="bg-zinc-900 w-full rounded-md text-white h-10 font-medium">
              Acessar
            </button>
        
          </form>
       
          <Link to="/register">
            Ainda não possui uma conta? Cadastre-se
          </Link>

        </div>
      </Container>
  )
}