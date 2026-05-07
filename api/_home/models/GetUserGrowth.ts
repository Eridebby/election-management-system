 // payload
export interface IGetUsersGrowthParams {
    search?: string;
    start_date: string;
    end_date: string
  }
  
 // response
export interface IGetUsersGrowthResponse {
    start_date:   Date;
    end_date:     Date;
    daily_growth: DailyGrowth[];
}

export interface DailyGrowth {
    date:  Date;
    count: number;
}

