import { NextPage } from 'next'
import { LandingLayout } from 'ui/landing'
import { useInView } from 'react-intersection-observer'
import Head from 'next/head'
// import Home from './dashboard'
import { CurrentSub } from 'ui/dashboard'
import ManageSubs from 'ui/dashboard/manageSubscribe'
import { Profile } from 'ui/account'
import Home from './login'

const Landing: NextPage = () => {
  const { ref, inView } = useInView({
    threshold: [0.1],
  })
  const { ref: footerRef, inView: inViewFooter } = useInView({
    threshold: 0,
  })
  
  return (
    <LandingLayout inView={inView || inViewFooter} ref={footerRef}>
      <Head>
        <title>JatieVIP</title>
      </Head>
      {/* <HeroSection /> */}
      {/* <Profile/> */}
      {/* <ManageSubs/> */}
      {/* <Home/> */}
      <Home/>

    </LandingLayout>
  )
}

export default Landing
