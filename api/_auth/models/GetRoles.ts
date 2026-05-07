// Request Parameters (if applicable)
export interface IGetRolesParams {
  role?: string; 
  search: string;
   page: number;
  count: number;
  current_page: number;
  per_page: number;
}

// API Response
export type Role = IGetRolesResponse
export interface IGetRolesResponse {
  count:        number;
  current_page: number;
  next:         null;
  previous:     null;
  per_page:     number;
  total_page:   number;
  results:      Result[];
}

export interface Result {
  id:                number;
  role:              string;
  description:       null | string;
  permissions:       string[];
  no_of_permissions: number;
  no_of_members:     number;
  is_active:         boolean;
}






// Error Handling
export interface ErrorUnverified {
  detail: string;
  code: "unverified";
  email: string;
  phone_number: string;
  id: string;
}

export interface ErrorIncorrect {
  detail: string;
  code: "authentication_failed";
}

export type IGetRolesError = ErrorIncorrect | ErrorUnverified;