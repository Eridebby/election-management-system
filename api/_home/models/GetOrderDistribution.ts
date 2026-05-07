 // payload
export interface IGetOrderDistributionParams {
    search?: string;
    start_date: string;
    end_date: string
     date: string
  }
  
 // response
export interface IGetOrderDistributionResponse {
    areas: Area[];
}

export interface Area {
    area_uuid:   string;
    area_name:   string;
    order_count: number;
}


