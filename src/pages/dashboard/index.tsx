import type { NextPage } from 'next'
import { MainLayout, Warning } from 'components'
import { CreateSub, CurrentSub } from 'ui/dashboard/'
import { ISub, IUser } from 'services/types'
import { AuthProvider, useAuth } from 'Contexts/Auth'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { StripeService } from 'services/stripe'
import { StripeError } from 'lib/error'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { isEmpty } from 'lodash'
import { mobileSub } from 'utils/helper'

const Home: NextPage = () => {
  const [loading, setLoading] = useState(false)
  const { user, ready } = useAuth()

  const subscription = useMemo(() => {
    if (!isEmpty(user?.subscriptions)) {
      return user?.subscriptions[0]
    }

    return null
  }, [user])

  console.log(subscription)
  
  return (
    <>
      <Head>
        <title>Dashboard</title>
      </Head>
      <MainLayout className="pt-[66px]">
        {loading ? (
          <div className="max-w-screen-move-fit mx-auto px-5 min-h-[calc(100vh-160px)]">Loading</div>
        ) : (
          <div>
            {/* {userSubs?.status === 'past_due' && <Warning paymentUrl={userSubs?.latest_invoice.hosted_invoice_url} />} */}
            {user?.isVIP ? (
              <CurrentSub
                subs={subscription}
                className="max-w-screen-move-fit mx-auto flex flex-col mt-[23px] sm:mt-[53px] min-h-[calc(100vh-209px)] px-5"
              />
            ) : (
              <CreateSub className="max-w-screen-move-fit mx-auto flex flex-col mt-[23px] x:mt-[53px] min-h-[calc(100vh-209px)] px-5" />
            )}
          </div>
        )}
      </MainLayout>
    </>
  )
}

export default Home
