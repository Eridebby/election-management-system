 // payload
export interface IGetTotalUsersParams {
    start_date: string;
    end_date: string
  }
  
 // response
export interface IGetTotalUsersResponse {
    duration_days:      number;
    profile_type_stats: ProfileTypeStat[];
}

export interface ProfileTypeStat {
    profile_type: string;
    total:        number;
    growth:       Growth;
}

export interface Growth {
    value:    string;
    polarity: number;
}


