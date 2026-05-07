 // payload
export interface IGetTransactionParams {
    search?: string;
    start_date: string;
    end_date: string
  }
  
 // response
export interface IGetTransactionResponse {
    duration_days:     number;
    transaction_stats: TransactionStat[];
    withdrawals:       Withdrawals;
}

export interface TransactionStat {
    transaction_type: string;
    total:            number;
    growth:           Growth;
}

export interface Growth {
    value:    Value;
    polarity: number;
}

export enum Value {
    The0 = "0%",
    The000 = "0.00%",
}

export interface Withdrawals {
    total:  number;
    growth: Growth;
}
