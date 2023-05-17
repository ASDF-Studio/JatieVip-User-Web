import type { GetServerSideProps, NextPage } from 'next'
import React, { useState } from 'react'
import { Step1, Step2 } from 'ui/login'
import { LoginSteps } from 'types'
import { LoginSideBar } from 'components/loginSideBar'
import { MainLayout } from 'components'
import { useFormik } from 'formik'
import { AuthProvider } from 'Contexts/Auth'
import { useRouter } from 'next/router'
import axios, { AxiosError } from 'axios'
import { loginSchema } from 'utils/schema'
import { sessionOptions } from 'lib/session'
import { withIronSessionSsr } from 'iron-session/next'
import Head from 'next/head'

const Home: NextPage = (): React.ReactElement => {
  const router = useRouter()
  const [step, setStep] = useState<LoginSteps>('step1')
  const [showError, setShowError] = useState(false)

  const verifyCode = async (phoneNumber: string, token: number) => {
    await axios.post('/api/login', {
      phoneNumber,
      token,
    })
  }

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
        router.replace('/dashboard')
      } catch (e) {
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
      case 'step1':
        return <Step1 phoneNumber={phoneNumber} handleChangeForm={handleInputChange} onChangeStep={handleChangeStep} />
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

  return (
    <AuthProvider>
      <Head>
        <title>Movefit Login</title>
      </Head>
      <MainLayout hiddenDesktop stickyFooter withNavBar={false}>
        <div className="flex justify-between mt-[66px] x:mt-0">
          <LoginSideBar className="w-[72%] hidden x:block" />

          {getStepsUI(step)}
        </div>
      </MainLayout>
    </AuthProvider>
  )
}

export const getServerSideProps: GetServerSideProps = withIronSessionSsr(async ({ req, res }) => {
  const { token, user } = req.session

  req.session.token =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwicGhvbmVfbnVtYmVyIjoiKzk3Njk5MDMyODk0Iiwicm9sZSI6InVzZXIiLCJpYXQiOjE2Nzc3NjI0Mjh9.OQTOR7juQVMiopJmSF9nMPKTuRhBpLapfW50iznFAh4'

  req.session.user = {
    id: 52,
    username: 'TestCase003',
    first_name: 'TestName',
    last_name: 'TestLastName',
    phone_number: '+8801792527033',
    email: null,
    stripe_customer_id: 'cus_NCgzt88wS1sYVk',
    date_of_birth: '1983-01-01 00:00:00',
    gender: 'male',
    public: true,
    subscribed: true,
    theme: 'light',
    token: '26690',
    token_expiration: '2023-02-25 20:02:32',
    photo: 'https://media.movefit.cloud/photo-1670260166554.jpg',
    started_program_id: 181,
    completed_workouts: 0,
    workouts_shared: 0,
    habits_streak: 0,
    time_zone: 'Asia/Ulaanbaatar',
    tutorial: true,
    is_reviewer: false,
    createdAt: '2022-11-14T16:59:47.000Z',
    updatedAt: '2022-12-16T05:53:19.000Z',
    subscription: {
      id: 2889,
      user_id: 158,
      valid_from: '2022-12-15T13:54:36.000Z',
      valid_to: '2022-12-22T15:59:59.000Z',
      transaction_id: null,
      product_id: null,
      type: '6months',
      createdAt: '2022-12-15T13:54:39.000Z',
      updatedAt: '2022-12-15T13:54:39.000Z',
    },
    numberOfFollowers: 0,
    numberOfFollowing: 0,
  }

  await req.session.save()

  if (token && user) {
    return {
      props: {},
      redirect: {
        destination: '/dashboard',
        permanent: true,
      },
    }
  }

  return {
    props: {},
  }
}, sessionOptions)

export default Home
