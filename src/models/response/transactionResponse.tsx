interface TransactionResponse{
    id: number,
    createdOn: Date,
    updatedOn: Date,
    updatedBy: Date,
    userId: number,
    sheetIdentifier: string,
    exchange: string,
    yearMonth: string,
    date: Date,
    transactionValue: number,
    direction: string,
    symbol: string
}

export default TransactionResponse;

