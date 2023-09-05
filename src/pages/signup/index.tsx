/* eslint-disable padding-line-between-statements */
import type { GetServerSideProps, NextPage } from 'next'
import { MainLayout } from 'components'
import React, { useState } from 'react'
import { Step3, Step4 } from 'ui/signup'
import { SignUpSteps } from 'types'
import { LoginSideBar } from 'components/loginSideBar'
import { sessionOptions } from 'lib/session'
import { withIronSessionSsr } from 'iron-session/next'
import { IUser } from 'services/types'
import { AuthProvider, useAuth } from 'Contexts/Auth'
import { AccountService, AuthService } from 'services'
import { ApiErrorResponse } from 'services/api'
import Head from 'next/head'
import { useFormik } from 'formik'
import { updateProfileSchema } from 'utils/schema'
import { AxiosError } from 'axios'
import { useRouter } from 'next/router'

const SignUp: NextPage = (): React.ReactElement => {
  const { user, checkUser, ready } = useAuth()
  const route = useRouter()

  const getStateDefault = (): SignUpSteps => {
    if (!user?.username) {
      return 'step1'
    }

    return 'step2'
  }

  const [state, setState] = useState<SignUpSteps>(getStateDefault())
  const [loading, setLoading] = useState(false)

  const handleChangeStep = (step: SignUpSteps) => setState(step)

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      firstName: user?.fullName?.split(' ')?.[0] || '',
      lastName: user?.fullName?.split(' ')?.[1] || '',
      email: user?.primaryEmail || '',
      phoneNumber: user?.contact || '',
      birthDay: user?.dob || '',
      gender: user?.gender || 'male',
      location: user?.location || '',
      imageURL: user?.profilePic || null,
      filePath: null,
      username: user?.username || '',
    },
    validationSchema: updateProfileSchema,
    onSubmit: async ({ firstName, lastName, email, birthDay, gender, imageURL, filePath, location, username }) => {
      setLoading(true)
      try {
        await AccountService.updateUser({
          fullname: `${firstName} ${lastName}`.trim(),
          primaryEmail: email,
          dob: birthDay,
          location,
          profilePic: imageURL,
          gender: gender.toLowerCase(),
          id: user?.id,
          username,
          filePath: filePath,
        })
        checkUser()
        route.replace('/dashboard')
      } catch (e) {
        if (e instanceof AxiosError) {
          // if (e.response.status === 401) {
          //   router.push('/login')
          // } else if (e.response.status === 500) {
          //   router.push('/500')
          // } else {
          //   console.log(e)
          // }
        }
      } finally {
        setLoading(false)
      }
    },
  })

  const { setFieldTouched, setFieldValue, errors, touched } = formik
  const { username } = formik.values

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setFieldTouched(name, true, true)
    setFieldValue(name, value)
  }

  const getStepsUI = (step: SignUpSteps) => {
    switch (step) {
      case 'step1':
        return (
          <Step3
            username={username}
            onChangeStep={handleChangeStep}
            errors={errors}
            handleInputChange={handleInputChange}
          />
        )
      case 'step2':
        return (
          <Step4
            loading={loading}
            values={formik.values}
            handleInputChange={handleInputChange}
            setFieldTouched={setFieldTouched}
            setFieldValue={setFieldValue}
            errors={errors}
            touched={touched}
            onSumbit={formik.submitForm}
          />
        )
      default:
        return <div>Loading</div>
    }
  }

  if (!ready) {
    return <h1>Loading</h1>
  }

  return (
    <>
      <Head>
        <title>JatieVIP signup</title>
      </Head>
      <MainLayout hiddenDesktop stickyFooter={state !== 'step2'} withNavBar={false}>
        <div className="flex justify-between mt-[66px] x:mt-0">
          <LoginSideBar className="w-[72%] hidden x:block" />
          {getStepsUI(state)}
        </div>
      </MainLayout>
    </>
  )
}

export default SignUp
