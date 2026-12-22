import { toast } from "react-toastify";
import { Container } from "../../components/container";
import { PanelHeader } from "../../components/panelheader";
import { Input } from "../../components/input";
import { ChangeOldPassword } from "../../models/request/changeOldPassword";
import { Put } from "../../services/apiConnection";
import { UserProps } from "../../contexts/authContext";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from 'zod';

const cryptoSheetApiLink = import.meta.env.VITE_CRYPTO_API_URL;

const schema = z.object({
  oldPassword: z.string().min(7, "A senha precisa ter pelo menos 7 caracteres").nonempty("O campo senha é obrigatório"),
  newPassword: z.string().min(7, "A senha precisa ter pelo menos 7 caracteres").nonempty("O campo senha é obrigatório")
})

type FormData = z.infer<typeof schema>

export function ChangePassword() {
  const UserPropsEmpty:UserProps = {
    name:  null,
    uuid:  null,
    accessToken: null,
    refreshToken: null,    
    signed: false   
  }
  const localStorageItem = localStorage.getItem('user') != null?  JSON.parse(localStorage.getItem('user')!) : UserPropsEmpty;
  const user:UserProps = localStorageItem;

  const {register, handleSubmit, formState: {errors} } = useForm<FormData>({
      resolver: zodResolver(schema),
      mode: "onChange"
  })

    
  async function onSubmit(data: FormData){
      const userData:any = user == null? null: user
      const accessToken = userData.accessToken
      const changePassword:ChangeOldPassword = {
        userIdentifier: userData.uuid,
        password: data.oldPassword,
        newPassword: data.newPassword
      }

      const returnData = await Put(cryptoSheetApiLink, "/User/ChangePassword", changePassword, accessToken)
      if(returnData?.status == 204) toast.success("Senha alterada com sucesso!")
      else if(returnData?.status == 400) toast.error("Erro ao alterar a senha! Um mais ou dados inválidos foram inseridos")
      else toast.error("Erro ao alterar a senha!")
  }

  return (
    <Container>
      <PanelHeader/>
        <div className="w-100 mx-auto min-h-screen flex justify-center items-center flex-col gap-4">
           <form
            className="bg-white max-w-x1 w-full rounded-lg p-4"
            onSubmit={handleSubmit(onSubmit)}
            >
            <div className="mb-3">
              <Input 
                type="password"
                placeholder="Digite sua antiga senha..."
                name="oldPassword"
                error={errors.oldPassword?.message}
                register={register}
              />
            </div>  
             <div className="mb-3">
              <Input 
                type="password"
                placeholder="Digite sua nova senha..."
                name="newPassword"
                error={errors.newPassword?.message}
                register={register}
              />
            </div>     
            <button type="submit" className="bg-zinc-900 w-full rounded-md text-white h-10 font-medium">
              Alterar Senha
            </button>          
           </form> 
        </div>
    </Container>
  )
}