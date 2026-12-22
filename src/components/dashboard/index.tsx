import DashboardResponse from "../../models/response/dashboardResponse";

interface DashboardProps{
    dashboard: DashboardResponse
}

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';




const SimpleBarChartWinLoss = ({data}:any) => {
  return (
    <BarChart
      style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid />
      <XAxis dataKey="label" />
      <YAxis width="auto" />
      <Tooltip />
      <Legend />
      <Bar dataKey="Win" radius={[10, 10, 0, 0]}   fill="#3b8"/>
      <Bar dataKey="Loss" radius={[10, 10, 0, 0]}   fill="#FF0000"/> 
      <RechartsDevtools />
    </BarChart>
  );
};

const SimpleBarChartLongShort = ({data}:any) => {
  return (
    <BarChart
      style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid />
      <XAxis dataKey="label" />
      <YAxis width="auto" />
      <Tooltip />
      <Legend /> 
      <Bar dataKey="Long" radius={[10, 10, 0, 0]}   fill="##FFEA00"/>
      <Bar dataKey="Short" radius={[10, 10, 0, 0]}   fill="#4169E1"/> 
      <RechartsDevtools />
    </BarChart>
  );
};


export function Dashboard({dashboard}: DashboardProps){
    let dataListWinLoss = [
    { label: 'Dados', Win: dashboard.gainQty, Loss: dashboard.lossQty},
    ];
    let dataListLongShort = [
    { label: 'Dados', Long: dashboard.longQty, Short: dashboard.shortQty },
    ];

    return(
     
        <>
            <h1>Profit: R${dashboard.profit.toFixed(2).toString().replace('.',',')}</h1>
            <SimpleBarChartWinLoss data={dataListWinLoss}/>
            <SimpleBarChartLongShort data={dataListLongShort}/>
        </>
           
   )
}
