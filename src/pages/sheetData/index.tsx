
import { Container } from "../../components/container";
import { PanelHeader } from "../../components/panelheader";
import { AuthContext, UserProps } from "../../contexts/authContext";
import { Suspense, use, useContext, useState } from "react";
import { Get, Post } from "../../services/apiConnection";
import TransactionRequest from "../../models/request/transactionRequest";
import TransactionResponse from "../../models/response/transactionResponse";
import { Input } from "../../components/input";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import  *  as TransactionsComponent from "../../components/transactions";
import  *  as DashboardComponent from "../../components/dashboard";
import DashboardResponse from "../../models/response/dashboardResponse";
import DashboardRequest from "../../models/request/dashboardRequest";
import { toast } from "react-toastify";

const cryptoSheetApiLink = import.meta.env.VITE_CRYPTO_API_URL;
const anoAtual = new Date(Date.now()).getFullYear().toString(); 


const schema = z.object({
  year: z.string()
         .nonempty("O campo ano é obrigatório")
         .min(4, "O ano deve que ter 4 digitos")
         .refine((valor) => !valor || /^\d+$/.test(valor), 
          {
           message: "Somente numeros são permitidos",
          })  
})

type FormData = z.infer<typeof schema>

export function SheetData() {

  const [year, setYear] = useState<string>(anoAtual);
  const [yearSubmit, setYearSubmit] = useState<string>("")
  const {register, handleSubmit, formState: {errors} } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange"
  })

  const UserPropsEmpty:UserProps = {
    name:  null,
    uuid:  null,
    accessToken: null,
    refreshToken: null,    
    signed: false  
  }
  const localStorageItem = localStorage.getItem('user') != null?  JSON.parse(localStorage.getItem('user')!) : UserPropsEmpty;
  const user:UserProps = localStorageItem;
  const userData:any = user == null? null: user
  const accessToken = userData.accessToken  

   function handleYearChange(e: any) { ;
     setYear(e.target.value)
   }

  async function onSubmit(data: FormData){
    setYearSubmit(data.year)
  }

  // Get Dashboard Endpoint/Component
  async function getDashboard(){ 
     const dashboardRequestData:DashboardRequest = {
       userGuid: userData.uuid,                           
       year: `${yearSubmit == ""  ?  anoAtual : yearSubmit}`                               
     }   
     const returnData:any = await Post(cryptoSheetApiLink, `/Transaction/PostDashboard`, dashboardRequestData, accessToken)
     if(returnData?.status != 200)  toast.error(`${returnData?.data?.errors}`)
     return returnData?.data
   }

   const dashboardPromise = getDashboard();

   const Dashboard = () => {
     const dashboard:any = use(dashboardPromise) as DashboardResponse
     if(dashboard) return <DashboardComponent.Dashboard dashboard = {dashboard} />
     else return <></>
   }

  
  // Get Transtions Endpoint/Component
  async function getTransactions(){  
     const transactionRequest:TransactionRequest = {
       userIdentifier: userData.uuid,                           
       year: `${yearSubmit == ""  ?  anoAtual : yearSubmit}`                               
     }   
     const queryStringContent = `?userGuid=${transactionRequest.userIdentifier}&year=${transactionRequest.year}`
     const returnData:any = await Get(cryptoSheetApiLink, `/Transaction`, queryStringContent, accessToken)
     if(returnData?.status != 200)  toast.error(`${returnData?.data?.errors}`)
     return returnData?.data?.lstTransactions
   }

   const transactionsPromise = getTransactions();

   const Transactions = () => {
     const transactions:any = use(transactionsPromise) as TransactionResponse[]
     if(transactions[0]) return <TransactionsComponent.Transactions transactions = {transactions} />
     else return <></>
   }

  return (
    <Container>
      <PanelHeader/>
        <div className="w-100 mx-auto pt-20 flex justify-center items-center flex-col gap-4">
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
                  <button type="submit" className="bg-zinc-900 w-full rounded-md text-white h-10 font-medium">
                    Buscar
                  </button>  
              </form>
          </div>
       
         <div className="flex items-center justify-center mt-10">
          <Suspense fallback={<h1>Carregando...</h1>}>
            <div className="flex-col justify-items-center"> 
              <div className="pb-5">
                <Transactions/>
              </div>
                <Dashboard/>
            </div>
          </Suspense>
         </div>
    </Container>
  )
}