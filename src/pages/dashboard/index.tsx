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
  const { user, ready, userSubscription } = useAuth()

  if (!ready) {
    return <h1>Loading...</h1>
  }

  return (
    <>
      <Head>
        <title>Dashboard</title>
      </Head>
      <MainLayout className="pt-[66px]">
        <div>
          {/* {userSubs?.status === 'past_due' && <Warning paymentUrl={userSubs?.latest_invoice.hosted_invoice_url} />} */}
          {user?.isVIP ? (
            <CurrentSub
              subs={userSubscription}
              className="max-w-screen-move-fit mx-auto flex flex-col mt-[23px] sm:mt-[53px] min-h-[calc(100vh-209px)] px-5"
            />
          ) : (
            <CreateSub className="max-w-screen-move-fit mx-auto flex flex-col mt-[23px] x:mt-[53px] min-h-[calc(100vh-209px)] px-5" />
          )}
        </div>
      </MainLayout>
    </>
  )
}

export default Home
