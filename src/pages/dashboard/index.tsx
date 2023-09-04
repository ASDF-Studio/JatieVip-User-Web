import type { NextPage } from 'next'
import { MainLayout, Warning } from 'components'
import { CreateSub, CurrentSub } from 'ui/dashboard/'
import { useAuth } from 'Contexts/Auth'
import Head from 'next/head'
import { useRouter } from 'next/router'

const Home: NextPage = () => {
  const { user, ready, userSubscription } = useAuth()
  const router = useRouter()

  if (!ready) {
    return <h1>Loading...</h1>
  }

  if (ready && !user) {
    router.push('/')
    return <h1>Redirecting to login page</h1>
  }

  console.log('user ===================             ', user)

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
