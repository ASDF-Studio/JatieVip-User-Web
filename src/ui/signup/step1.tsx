import { Button, Input } from 'components'
import React, { Dispatch, useState } from 'react'
import { Typography } from '@mui/material'
import { LoginSteps } from 'types'
import { useNavigate } from 'hooks/UseRouter'
import { ApiErrorResponse } from 'services/api'
import Link from 'next/link'

type Props = {
  onChangeStep: Dispatch<LoginSteps>
  handleChangeForm: (name: string, value: string) => void
  phoneNumber: string
}

const Step1: React.FC<Props> = ({ onChangeStep, handleChangeForm, phoneNumber }): React.ReactElement => {
  const { navigateTo } = useNavigate()

  const [loading, setLoading] = useState<boolean>(false)

  const handleLogin = async () => {
    try {
      setLoading(true)

      onChangeStep('step2')
    } catch (e) {
      if (e instanceof ApiErrorResponse) {
        console.log(e)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex max-w-[520px] mx-auto px-[26px] pt-20 x:pt-0 x:h-screen overflow-y-auto x:gap-[222px]  x:px-[28px] w-full flex-col x:justify-between pb-[28px] relative">
      <div />
      <div className="w-full x:w-[447px] mx-auto flex-col">
        <div className="flex mt-[28px] x:mt-0 flex-col gap-[12px] mb-[28px] x:mb-[51px]">
          <Typography variant="heading7" className="text-center font-rec x:text-left">
            Sign Up
          </Typography>
        </div>
        <div className="flex flex-col gap-4">
          <form onSubmit={handleLogin}>
            <div className="flex flex-col gap-4">
              <Input
                focus
                placeholder="Enter Phone Number"
                value={phoneNumber}
                // onChange={(e) => handleChangeForm('phoneNumber', e.target.value)}
                className="rounded-lg font-rec py-[2px] px-3 bg-border-grey font-sans"
              />

              <Button
                color="success"
                className="bg-secondary-light-yellow shadow-secondaryShadow font-sans"
                textClassName="text-white"
                variant="fill"
                onClick={handleLogin}
                loading={loading}
                disabled={loading}
              >
                Sign Up
              </Button>
            </div>
          </form>
          <div className="flex justify-between items-center">
            <div className="w-[40%] h-[1px] bg-[#f5f7f9]" />
            <Typography className="text-primary-grey font-rec">or</Typography>
            <div className="w-[40%] h-[1px] bg-[#f5f7f9]" />
          </div>
          <div className="flex flex-col gap-2.5 x:gap-4">
            <Typography className="ml-[7px] text-[16px] font-semibold font-rec">Already have an account?</Typography>
            <Button onClick={() => navigateTo('/login')} 
              className="bg-fill-lightYellow shadow-secondaryShadow font-sans"
              textClassName="text-primary-brand"
              variant="landingButton">
              Login
            </Button>
          </div>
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
            className="leading-[1.88] font-semibold text-text-black hover:underline underline-offset-1"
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
