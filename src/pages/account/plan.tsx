import type { NextPage } from 'next'
import { MainLayout } from 'components'
import { ManageSub } from 'ui/dashboard/'
import { useAuth } from 'Contexts/Auth'
import { IUser } from 'services/types'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { isEmpty } from 'lodash'

type Props = {
  user: IUser
}

const Home: NextPage<Props> = () => {
  const { user, userSubscription, ready } = useAuth()
  const router = useRouter()

  if (!user && ready) {
    router.push('/login')

    return <h1>redirecting to login page</h1>
  }

  if (ready && !userSubscription) {
    router.push('/dashboard')
    return <h1>redirecting to dashboard</h1>
  }


  return (
    <>
      <Head>
        <title>Manage Plan</title>
      </Head>
      <MainLayout className="pt-[66px] px-5">
        {!ready ? (
          <div className="max-w-screen-move-fit mx-auto px-5 min-h-[calc(100vh-160px)]">Loading</div>
        ) : (
          <ManageSub
            sub={userSubscription}
            className="max-w-screen-move-fit mx-auto flex flex-col mt-[23px] sm:mt-[53px] mb-[50px] "
          />
        )}
      </MainLayout>
    </>
  )
}

export default Home
