 // payload
export interface IGetTotalDeliveryParams {
    search?: string;
    start_date: string;
    end_date: string
  }
  
 // response
export interface IGetTotalDeliveryResponse {
    type:              string;
    total:             number;
    growth:            Growth;
    comparison_period: string;
}

export interface Growth {
    value:    string;
    polarity: number;
}
