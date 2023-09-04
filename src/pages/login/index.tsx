import type { GetServerSideProps, NextPage } from 'next'
import React, { useState } from 'react'
import { Step1, Step2 } from 'ui/login'
import { LoginSteps } from 'types'
import { LoginSideBar } from 'components/loginSideBar'
import { MainLayout } from 'components'
import { useFormik } from 'formik'
import { AuthProvider, useAuth } from 'Contexts/Auth'
import { useRouter } from 'next/router'
import axios, { AxiosError } from 'axios'
import { loginSchema } from 'utils/schema'
import { sessionOptions } from 'lib/session'
import { withIronSessionSsr } from 'iron-session/next'
import Head from 'next/head'
import Step0 from 'ui/login/step0'
import { Step3, Step4 } from 'ui/signup'
import { IUser } from 'services/types'
// import { Step1, Step2, Step3, Step4 } from 'ui/signup'

const Home: NextPage = (): React.ReactElement => {
  const router = useRouter()
  const [step, setStep] = useState<LoginSteps>('step0')
  const [showError, setShowError] = useState(false)
  const { verifyCode, user } = useAuth()

  const formik = useFormik({
    initialValues: {
      phoneNumber: '',
      code: '',
    },
    validationSchema: loginSchema,
    onSubmit: async ({ phoneNumber, code }) => {
      setShowError(false)
      try {
        await verifyCode(`+${phoneNumber}`, Number(code))
      } catch (e) {
        console.log('===', e)
        if (e instanceof AxiosError) {
          setShowError(true)
        }
      }
    },
  })

  const { setFieldTouched, setFieldValue } = formik

  const { phoneNumber, code } = formik.values

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setFieldTouched(name, true, true)
    formik.setFieldValue(name, value)
  }

  const handleChangeStep = (step: LoginSteps) => setStep(step)

  const getStepsUI = (step: LoginSteps) => {
    switch (step) {
      case 'step0':
        return <Step0 phoneNumber={phoneNumber} handleChangeForm={handleInputChange} onChangeStep={handleChangeStep} />
      case 'step1':
        return <Step1 phoneNumber={phoneNumber} handleChangeForm={handleInputChange} onChangeStep={handleChangeStep} />
      case 'step2':
        return <Step3 onChangeStep={handleChangeStep} />
      case 'step3':
        return <Step4 />
      default:
        return (
          <Step2
            error={showError}
            sumbitForm={formik.submitForm}
            handleChangeForm={setFieldValue}
            code={code}
            phoneNumber={phoneNumber}
            setError={setShowError}
            onChangeStep={handleChangeStep}
          />
        )
    }
  }

  if (user) {
    if (!user?.username || !user?.primaryEmail) {
      router.replace('/signup')
      return <h1>Redirecting to signup</h1>
    } else {
      router.replace('/dashboard')
      return <h1>Redirecting to dashboard</h1>
    }
  }

  return (
    <>
      <Head>
        <title>Jatie Login</title>
      </Head>
      <MainLayout hiddenDesktop stickyFooter withNavBar={false}>
        <div className="flex justify-between mt-[66px] x:mt-0">
          <LoginSideBar className="w-[72%] hidden x:block" />

          {getStepsUI(step)}
        </div>
      </MainLayout>
    </>
  )
}

export default Home
