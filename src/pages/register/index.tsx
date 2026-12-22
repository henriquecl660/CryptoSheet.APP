import { Container } from "../../components/container"
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'

import { Input } from '../../components/input'
import { useForm } from "react-hook-form"
import z from 'zod';
import {zodResolver} from '@hookform/resolvers/zod'
import { useState } from "react"
import { Post } from "../../services/apiConnection"
import * as RegisterUser from "../../models/request/register"
import { toast } from "react-toastify"

const cryptoSheetApiLink = import.meta.env.VITE_CRYPTO_API_URL;

function setCharAt(str: string, index: number, chr: string) {
    if(index > str.length-1) 
    {
      return str;
    }
    return str.substring(0, index) + chr + str.substring(index + 1);
}

const schema = z.object({
  userName: z.string().nonempty("O campo nome do usuário é obrigatório"),
  password: z.string().min(7, "A senha precisa ter pelo menos 7 caracteres").nonempty("O campo senha é obrigatório"),
  birthDate: z.string().min(10, "A data de nascimento precisa ter 12 caracteres").nonempty("A data de nascimento não pode estar vazia")
})

type FormData = z.infer<typeof schema>

export function Register() {

  const [birthDate, setBirthDate] = useState<string>("");
  const {register, handleSubmit, formState: {errors} } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange"
  })

  function handleBirthDateChange(e: any) { 
      var inputValueMask = e.target.value.replaceAll(/[^0-9\/]+$/g, "");
      inputValueMask = setCharAt(inputValueMask, 2, '/')
      inputValueMask = setCharAt(inputValueMask, 5, '/')
      setBirthDate(inputValueMask.toString())
  }
  
  async function onSubmit(data: FormData){
    
    const dataSplit = data.birthDate.split('/');
    const year = parseInt(dataSplit[2])
    const month =  parseInt(dataSplit[1])
    const day =  parseInt(dataSplit[0])

    const register:RegisterUser.default = {
      name: data.userName,
      password: data.password,
      birthDate:  new Date(year, month, day)
    }
    const returnData = await Post(cryptoSheetApiLink, "/User", register)

    if(returnData?.status == 201) toast.success("Cadastro realizado com sucesso! Favor realizar o login com seus dados")
    else toast.error(`${returnData?.data?.errors}`)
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
              value={birthDate} 
              onChange={handleBirthDateChange}
              type="text"
              placeholder="Digite sua data de nascimento..."
              name="birthDate"
              error={errors.birthDate?.message}
              register={register} 
              maxLength={10}
             />
           </div>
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

          <Link to="/">
            Já possui uma conta? Faça o login!
          </Link>

        </div>
      </Container>
  )
}