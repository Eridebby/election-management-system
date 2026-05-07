 // payload
export interface IGetTotalRevenueParams {
    search?: string;
    start_date: string;
    end_date: string
  }
  
 // response
export interface IGetTotalRevenueResponse {
    duration_days:      number;
    member_store_stats: MemberStoreStat[];
}

export interface MemberStoreStat {
    type:   string;
    total:  number;
    growth: Growth;
}

export interface Growth {
    value:    string;
    polarity: number;
}

