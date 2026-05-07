// payload
export interface IPostAssignChecklistPath {
 user_uuid: string;
}

// response
export interface IPostAssignChecklistBody {
   email: string;
  user_uuid: string;
  checklist_type: string;
  
}

// Response shape for a successful request
export interface IPostAssignChecklistResponse {
  email: string;
  user_uuid: string;
  checklist_type: string;
}

// Optional error shape for handling error responses
export interface IPostAssignChecklistError {
  detail: string;
  code?: string;
}
