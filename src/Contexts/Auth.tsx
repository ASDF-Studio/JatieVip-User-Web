/* eslint-disable */
import axios, { AxiosResponse } from 'axios'
import { useRouter } from 'next/router'
import React, { createContext, FC, useContext, useEffect, useState } from 'react'
import { AuthService } from 'services'
import { IUser } from 'services/types'

export interface AuthState {
  user?: IUser
  setUser?: React.Dispatch<React.SetStateAction<IUser>>
  sendCode: (phoneNumber: string) => Promise<unknown>
  updateUser?: (value: IUser) => void
  logOut?: () => void
  ready?: boolean
  verifyCode?: (phoneNumber: string, token: number) => Promise<unknown>
}

const AuthContext = createContext<AuthState>({} as AuthState)

declare global {
  interface Window {
    recaptchaVerifier: any
  }
}

export const AuthProvider: FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<IUser>(null)
  const [ready, setReady] = useState<boolean>(false)
  const router = useRouter()

  const checkUser = async () => {
    try {
      const localUser = localStorage.getItem('user')

      if (localUser) {
        setUser(JSON.parse(localUser))
      }
    } catch (err) {
      console.log(err)
    } finally {
      setReady(true)
    }
  }

  useEffect(() => {
    checkUser()
  }, [])

  const updateUser = (arg: IUser) => {
    setUser(arg)
  }

  const verifyCode = async (phoneNumber: string, code: number) => {
    try {
      console.log(phoneNumber, code)
      const user = await AuthService.verifyLogin({
        phoneNumber,
        otp: code,
      })

      localStorage.setItem('user', JSON.stringify(user))
      setUser(user)
    } catch (err) {
      console.log('=============', err)
    }
  }

  const sendCode = (phoneNumber: string) => {
    return AuthService.login({
      phoneNumber,
    })
  }

  const logOut = () => {
    localStorage.removeItem('user')
    setUser(null)
    router.push('/login')
  }

  return (
    <AuthContext.Provider value={{ sendCode, ready, user, updateUser, verifyCode, logOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth: () => AuthState = () => useContext<AuthState>(AuthContext)
