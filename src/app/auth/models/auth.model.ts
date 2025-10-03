export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}
export interface LoginResponse {
  success: boolean;
  token: string;
  userId: string;
  message: string;
  errors: string[];
}
export interface RegisterCustomerRequest {
  UserName: string;
  email: string;
  password: string;
  confirmPassword: string;
  
}

export interface CustomerProfile {
  id: string;
  email: string;
  userName: string;
  lastLogin: string;
}


