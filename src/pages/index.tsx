import { NextPage } from 'next'
import { HeroSection, SecondHero, ThirdHero, ForthHero, Apple, LandingLayout, LeftBar } from 'ui/landing'
import { useInView } from 'react-intersection-observer'
import Head from 'next/head'
import { Reviews } from 'ui/landing/reviews'
import { Signup } from 'ui/landing/signup'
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

  const { ref: heroRef, inView: inViewSecondHero } = useInView({
    threshold: [0.3],
  })

  return (
    <LandingLayout inView={inView || inViewFooter} ref={footerRef}>
      <Head>
        <title>JatieVIP</title>
      </Head>
      {/* <LeftBar isBlue={inViewSecondHero} inView={inView || inViewFooter} /> */}
      {/* <HeroSection /> */}
      {/* <SecondHero ref={heroRef} /> */}
      {/* <div ref={ref}>
        <ThirdHero />
        <ForthHero />
        <Apple />
        <Reviews />
        <Signup />
      </div> */}
      {/* <Profile/> */}
      {/* <ManageSubs/> */}
      {/* <Home/> */}
      <Home/>

    </LandingLayout>
  )
}

export default Landing
