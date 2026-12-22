import TransactionResponse from '../../models/response/transactionResponse'

interface TransactionsProps{
    transactions: TransactionResponse[]
}

export function Transactions({transactions}: TransactionsProps){

    function formatarDataBR(data: Date) {
        if (!data) return "";

        // Evita que "2026-12-08" vire dia 07 por causa do fuso horário
        const d =
        typeof data === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data)
            ? new Date(`${data}T00:00:00`)
            : new Date(data);

        if (Number.isNaN(d.getTime())) return "";

        const dia = String(d.getDate()).padStart(2, "0");
        const mes = String(d.getMonth() + 1).padStart(2, "0");
        const ano = d.getFullYear();

        return `${dia}/${mes}/${ano}`;
    }

    return(
            <div className="overflow-y-auto scrollbar max-h-96">
                <table className="table-auto md:table-fixed border">
                <thead>
                    <tr className="p-px bg-red-500">
                    <th className="border p-1" >Corretora</th>
                    <th className="border p-1" >Ano/Mês</th>
                    <th className="border p-1" >Data</th>
                    <th className="border p-1" >Valor</th>
                    <th className="border p-1" >Short/Long</th>
                    <th className="border p-1" >Simbolo</th>
                    </tr>
                </thead>
                <tbody>
                {transactions.map((transaction: TransactionResponse, index: any) =>
                    <tr className={`border ${index % 2 == 0? `bg-white`:`bg-amber`}`} >
                    <th className="border p-1"> {transaction.exchange} </th>
                    <th className="border p-1"> {transaction.yearMonth} </th>
                    <th className="border p-1"> {formatarDataBR(transaction.date)} </th>
                    <th className="border p-1"> R${transaction.transactionValue.toFixed(2).replace('.',',')} </th>
                    <th className="border p-1"> {transaction.direction} </th>
                    <th className="border p-1"> {transaction.symbol} </th>
                    </tr>
                )}   
                    
                </tbody>
                </table>
            </div>
        )
}
