import { Button, Input } from 'components'
import React, { Dispatch, useState } from 'react'
import { Typography } from '@mui/material'
import { SignUpSteps } from 'types'
import { useNavigate } from 'hooks/UseRouter'
import { ApiErrorResponse } from 'services/api'
import Link from 'next/link'
import axios from 'axios'
import { useFormik } from 'formik'
import { updateUserNameSchema } from 'utils/schema'

type Props = {
  onChangeStep: Dispatch<SignUpSteps>
}

const Step1: React.FC<Props> = ({ onChangeStep }): React.ReactElement => {
  const { navigateTo } = useNavigate()

  const [loading, setLoading] = useState<boolean>(false)

  const formik = useFormik({
    initialValues: {
      username: '',
    },
    validationSchema: updateUserNameSchema,
    onSubmit: async ({ username }) => {
      try {
        setLoading(true)
        await axios.post('/api/user/update', {
          username: username.trim(),
        })
        onChangeStep('step2')
      } catch (e) {
        if (e instanceof ApiErrorResponse) {
          if (e.statusCode === 401) {
            navigateTo('/login')
          }
        }
      } finally {
        setLoading(false)
      }
    },
  })

  const { setFieldTouched, setFieldValue, errors } = formik

  const { username } = formik.values

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setFieldTouched(name, true, true)
    setFieldValue(name, value)
  }

  console.log(errors)

  return (
    <div className="flex max-w-[520px] mx-auto px-[26px] pt-20 x:pt-0 x:h-screen overflow-y-auto x:gap-[100px]  x:px-[28px] w-full flex-col x:justify-between pb-[28px] relative">
      <div />
      <div className="w-full x:w-[447px] mx-auto flex-col">
        <div className="flex mt-[28px] x:mt-0 flex-col gap-[12px] mb-[28px] x:mb-[94px]">
          <Typography variant="heading7" className="text-center font-rec x:text-left">
            Set up your Username
          </Typography>
        </div>
        <div className="flex flex-col gap-4">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              formik.submitForm()
            }}
          >
            <div className="flex font-rec flex-col gap-4">
              <Input
                focus
                placeholder="@Username"
                name="username"
                value={username}
                onChange={handleInputChange}
                className="rounded-lg py-[2px] px-3 bg-border-grey font-sans"
                status={errors.username && 'error'}
                helperText={errors.username}
              />
              <div className="max-w-[460px] pb-6 pt-2">
                <Typography className="text-[#86949f] font-semibold font-sans" variant="body2">
                  By continuing you accept our{' '}
                  <Link href="/privacy-policy">
                    <a className="underline">Privacy Policy</a>
                  </Link>{' '}
                  and{' '}
                  <Link href="/terms">
                    <a className="underline">Terms of Use</a>
                  </Link>
                </Typography>
              </div>

              <Button
                color="success"
                className="bg-secondary-light-yellow shadow-secondaryShadow font-sans"
                textClassName="text-white"
                variant="fill"
                type="submit"
                onClick={formik.submitForm}
                loading={loading}
                disabled={loading}
              >
                Next
              </Button>
            </div>
          </form>
        </div>
      </div>

      <div className=" flex-col items-center  hidden x:flex self-end justify-start">
        <div className="flex items-center gap-3">
          <Link href="/terms">
            <a>
              <Typography
                className="leading-[1.88] font-semibold text-black hover:underline underline-offset-1 font-sans"
                variant="body2"
              >
                Terms of Use
              </Typography>
            </a>
          </Link>
          <Typography
            className="leading-[1.88] font-semibold text-black hover:underline underline-offset-1 font-sans"
            variant="body2"
          >
            •
          </Typography>
          <Link href="/privacy-policy">
            <a>
              <Typography
                className="leading-[1.88] font-semibold text-black hover:underline underline-offset-1 font-sans"
                variant="body2"
              >
                Privacy Policy
              </Typography>
            </a>
          </Link>
          <Typography
            className="leading-[1.88] font-semibold text-text-black hover:underline underline-offset-1 font-sans"
            variant="body2"
          >
            •
          </Typography>
          <Link href="/giveaway-terms">
            <a>
              <Typography
                className="leading-[1.88] font-semibold text-text-black hover:underline underline-offset-1 font-sans"
                variant="body2"
              >
                Giveaway Terms & Conditions
              </Typography>
            </a>
          </Link>
        </div>
        <Typography className="leading-[2] text-black font-sans" variant="body2">
          © Jatie Vlogs LLC, Inc. All rights reserved.
        </Typography>
      </div>
    </div>
  )
}

export default Step1
