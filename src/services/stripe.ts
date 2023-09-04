import axios, { AxiosError } from 'axios'
import { StripeError } from 'lib/error'
import { IInvoice, ISub } from './types'
import rest from './api'

const AxiosInstance = axios.create({
  baseURL: '',
  headers: {
    'Content-Type': 'application/json',
  },
})

type CreateSessionParams = {
  userId: string
  productName: string
}

export const StripeService = {
  createSession: async (
    body: CreateSessionParams,
  ): Promise<{
    url: string
  }> => {
    try {
      const stripeSesion = await rest.post<{ data: { url: string } }>('/stripe/create_session', {
        body,
      })

      return stripeSesion.data
    } catch (e) {
      if (e instanceof AxiosError) {
        throw new StripeError(e.response.data.message, { statusCode: e.response.status })
      } else {
        throw new Error(e.message)
      }
    }
  },

  getUserSubs: async (body: { userId: string }): Promise<ISub> => {
    try {
      const stripeSubscription = await rest.post<{ data: ISub }>('/stripe/user', {
        body,
      })

      return stripeSubscription.data
      // return stripeSesion.data.data
    } catch (e) {
      if (e instanceof AxiosError) {
        throw new StripeError(e.response.data.message, { statusCode: e.response.status })
      } else {
        throw new Error(e.message)
      }
    }
  },
  createScheduleSub: async (body: { userId: string; changeProductId: string }): Promise<any> => {
    try {
      const stripeSesion = await rest.post<{
        data: ISub
      }>('/stripe/change', {
        body,
      })

      return stripeSesion.data
    } catch (e) {
      if (e instanceof AxiosError) {
        throw new StripeError(e.response.data.message, { statusCode: e.response.status })
      } else {
        throw new Error(e.message)
      }
    }
  },
  cancelSubscription: async (body: { userId: string; endAtThePeriod: boolean }): Promise<any> => {
    try {
      const res = await rest.post<{
        data: ISub
      }>('/stripe/update', {
        body,
      })

      return res.data
    } catch (e) {
      if (e instanceof AxiosError) {
        throw new StripeError(e.response.data.message, { statusCode: e.response.status })
      } else {
        throw new Error(e.message)
      }
    }
  },
  updateCurrentSub: async (body: { endAtThePeriod: boolean }): Promise<any> => {
    try {
      const stripeSesion = await AxiosInstance.post('/api/stripe/updateSubs', {
        ...body,
      })

      return stripeSesion.data.data
    } catch (e) {
      if (e instanceof AxiosError) {
        throw new StripeError(e.response.data.message, { statusCode: e.response.status })
      } else {
        throw new Error(e.message)
      }
    }
  },
  getUpcomingInvoice: async (body: { userId: string }): Promise<IInvoice> => {
    try {
      const stripeSesion = await rest.post<{ data: IInvoice }>('/stripe/getInvoice', {
        body,
      })

      console.log(stripeSesion)

      return stripeSesion.data
    } catch (e) {
      if (e instanceof AxiosError) {
        throw new StripeError(e.response.data.message, { statusCode: e.response.status })
      } else {
        throw new Error(e.message)
      }
    }
  },
  getSubsSchedule: async (): Promise<any> => {
    try {
      const stripeSesion = await AxiosInstance.post('/api/stripe/getSubsSchedule')

      return stripeSesion.data.data
    } catch (e) {
      if (e instanceof AxiosError) {
        throw new StripeError(e.response.data.message, { statusCode: e.response.status })
      } else {
        throw new Error(e.message)
      }
    }
  },
  listUserInvoice: async (body: {
    startingAfter?: string
    userId: string
  }): Promise<{ data: IInvoice[]; has_more: boolean }> => {
    try {
      const stripeSesion = await rest.post<{ data: IInvoice[]; has_more: boolean }>('/stripe/getListInvoice', {
        body,
      })

      return stripeSesion
    } catch (e) {
      if (e instanceof AxiosError) {
        throw new StripeError(e.response.data.message, { statusCode: e.response.status })
      } else {
        throw new Error(e.message)
      }
    }
  },
  removePayment: async (): Promise<any> => {
    try {
      const stripeSesion = await AxiosInstance.post('/api/stripe/removePayment')

      return stripeSesion.data.data
    } catch (e) {
      if (e instanceof AxiosError) {
        throw new StripeError(e.response.data.message, { statusCode: e.response.status })
      } else {
        throw new Error(e.message)
      }
    }
  },
}
