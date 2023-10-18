import { IUser } from './types'
import rest from './api'

export const authTokenKey = 'jwt_token'

export interface LoginParameter {
  phoneNumber: string
  captcha: string
}

export interface LoginResponse {
  jwtToken: string
}

export interface VerifyLoginParams {
  phoneNumber: string
  otp: number
}

const Service = {
  login: (body: LoginParameter) =>
    rest.post('auth/login', {
      body,
    }),
  verifyLogin: (body: VerifyLoginParams) =>
    rest.post<IUser>('auth/verifyotp', {
      body,
    }),
  getAccount: (body: { userId: string }) =>
    rest.post<{ data: IUser }>('user', {
      body,
    }),
}

export default Service
