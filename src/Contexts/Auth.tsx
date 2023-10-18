/* eslint-disable */
import axios, { AxiosResponse } from 'axios'
import { isEmpty } from 'lodash'
import { useRouter } from 'next/router'
import React, { createContext, FC, useContext, useEffect, useState } from 'react'
import { AuthService } from 'services'
import { StripeService } from 'services/stripe'
import { IUser } from 'services/types'

export interface AuthState {
  user?: IUser
  setUser?: React.Dispatch<React.SetStateAction<IUser>>
  sendCode: (phoneNumber: string, captchaCode: string) => Promise<unknown>
  updateUser?: (value: IUser) => void
  logOut?: () => void
  ready?: boolean
  verifyCode?: (phoneNumber: string, token: number) => Promise<unknown>
  userSubscription: any
  checkUser: any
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
  const [userSubscription, setUserSubscription] = useState(null)
  const router = useRouter()

  const checkUser = async () => {
    try {
      const localUser = localStorage.getItem('user')

      if (localUser) {
        const id = JSON.parse(localUser).id

        const res = await AuthService.getAccount({ userId: id })
        setUser({
          ...res.data,
        })

        if (!isEmpty(res.data.subscriptions)) {
          const sub = res.data.subscriptions[0]

          if (sub.stripe_subscription_id) {
            const stripeSub = await StripeService.getUserSubs({
              userId: id,
            })

            setUserSubscription({
              ...stripeSub,
              type: 'Stripe',
            })
          } else {
            setUserSubscription({
              ...sub,
              type: 'Mobile',
            })
          }
        }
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
      const user = await AuthService.verifyLogin({
        phoneNumber,
        otp: code,
      })
      localStorage.setItem('user', JSON.stringify(user))
      checkUser()
      return user
    } catch (err) {
      console.log('=============', err)
    }
  }

  const sendCode = (phoneNumber: string, captchaCode: string) => {
    return AuthService.login({
      phoneNumber,
      captcha: captchaCode
    })
  }

  const logOut = () => {
    localStorage.removeItem('user')
    setUser(null)
    router.push('/login')
  }

  return (
    <AuthContext.Provider
      value={{ sendCode, ready, user, updateUser, verifyCode, logOut, userSubscription, checkUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth: () => AuthState = () => useContext<AuthState>(AuthContext)
