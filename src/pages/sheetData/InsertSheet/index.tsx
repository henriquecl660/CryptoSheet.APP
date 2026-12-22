import { toast } from "react-toastify";
import { Container } from "../../../components/container";
import { PanelHeader } from "../../../components/panelheader";
import { Input } from "../../../components/input";
import {PostFormData } from "../../../services/apiConnection";
import { UserProps } from "../../../contexts/authContext";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from 'zod';
import { FileUploadMotion } from "../../../components/fileUpload/index"

const cryptoSheetApiLink = import.meta.env.VITE_CRYPTO_API_URL;

const schema = z.object({
  year: z.string()
         .nonempty("O campo ano é obrigatório")
         .min(4, "O ano deve que ter 4 digitos")
         .refine(
            (valor) => {
              const num = Number(valor);
              return valor.trim() !== "" && !isNaN(num) || num < 1 ;
            },
            {
              message: "O ano não pode ser menor que 1",
            })   
        ,
         
  month: z.string()
          .nonempty("O campo mês é obrigatório")
          .min(2, "O mes deve que ter 2 digitos")
          .refine(
            (valor) => {
              const num = Number(valor);
              return valor.trim() !== "" && !isNaN(num) && num < 13 || num < 1 ;
            },
            {
              message: "O mês não pode ser maior que 12 ou menor que 1",
            })
})

type FormData = z.infer<typeof schema>

export function InsertSheet() {

  const [year, setYear] = useState<string>("");
  const [month, setMonth] = useState<string>("");
  const UserPropsEmpty:UserProps = {
    name:  null,
    uuid:  null,
    accessToken: null,
    refreshToken: null,    
    signed: false  
  }
  const localStorageItem = localStorage.getItem('user') != null?  JSON.parse(localStorage.getItem('user')!) : UserPropsEmpty;
  const user:UserProps = localStorageItem;
  const [file, setFile] = useState<File | null>();
  const {register, handleSubmit, formState: {errors} } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange"
  })

  function handleYearChange(e: any) { 
      var inputValueMask = e.target.value.replaceAll(/[^0-9\/]+$/g, "");
      setYear(inputValueMask.toString())
  }

  function handleMonthChange(e: any) { 
      var inputValueMask = e.target.value.replaceAll(/[^0-9\/]+$/g, "");
      setMonth(inputValueMask.toString())
  }  


  
  async function onSubmit(data: FormData){

      const userData:any = user == null? null: user
      const accessToken = userData.accessToken
      const yearMonth = `${data.year}/${data.month}`,
      formDataFile: any = file;
      const formData = new FormData();
      formData.append(`yearMonth`, yearMonth)
      formData.append('UserGuid', userData.uuid,)
      formData.append('file', formDataFile);

      const returnData = await PostFormData(cryptoSheetApiLink, "/Transaction", formData, accessToken)

      if(returnData?.status == 201) {
        toast.success("Planilha inserida com sucesso!")
        setFile(null)
      }
      else toast.error(`${returnData?.data?.errors}`)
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
                value = {year}
                onChange={handleYearChange}
                type="text"
                placeholder="Digite o ano no formato de 4 dígitos ..."
                name="year"
                error={errors.year?.message}
                register={register}
                maxLength={4}
              />
            </div>
             <div className="mb-3">
              <Input 
                value = {month}
                onChange={handleMonthChange}
                type="text"
                placeholder="Digite o mês no formato de 2 dígitos ..."
                name="month"
                error={errors.month?.message}
                register={register}
                maxLength={2}
              />
             </div>  
             <div>
              <FileUploadMotion setFiles={setFile}/>
            </div>  
             <button type="submit" className="bg-zinc-900 w-full rounded-md text-white h-10 font-medium">
              Inserir
            </button>          
           </form> 
        </div>

    </Container>
  )
}