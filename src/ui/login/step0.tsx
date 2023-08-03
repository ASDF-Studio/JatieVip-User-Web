/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable react/jsx-curly-brace-presence */
import { Button } from 'components'
import React, { Dispatch, useState } from 'react'
import { Typography } from '@mui/material'
import { LoginSteps } from 'types'
import Link from 'next/link'
import 'react-phone-input-2/lib/material.css'

type Props = {
  onChangeStep: Dispatch<LoginSteps>
}

const Step0: React.FC<Props> = ({ onChangeStep }): React.ReactElement => {
  const [loading, setLoading] = useState<boolean>(false)

  const handleLogin = (e) => {
    e.preventDefault()

    onChangeStep('step1') // jatie
  }

  return (
    <div className="flex max-w-[520px] mx-auto px-[26px] h-[calc(100vh-67px)] pt-20 x:pt-0 x:h-screen overflow-y-auto x:gap-[100px] x:px-[28px] w-full flex-col x:justify-between pb-[28px] relative">
      <div />
      <div className="w-full x:max-w-[447px] mx-auto flex-col">
        <div className="flex mt-[28px] x:mt-0 flex-col gap-[12px] mb-[28px] x:mb-[20px]">
          <Typography variant="heading7" className="text-center font-rec x:text-left">
              Hey there! Welcome to JatieVIP
          </Typography>
        </div>
        <div className="flex flex-col gap-4">
          <form onSubmit={(e) => handleLogin(e)}>
            <div className="flex flex-col gap-4">

              <Button
                color="success"
                type="submit"
                className="bg-secondary-light-yellow shadow-secondaryShadow font-sans"
                textClassName="text-white"
                variant="fill"
                onClick={handleLogin}
                loading={loading}
                disabled={loading}
              >
                Login
              </Button>
              <Typography className="text-[#86949f] font-sans font-semibold flex justify-center" variant="body2">
                  or
              </Typography>

              <Typography variant="body2" className="font-sans font-semibold pl-5">
                Don’t have an account?
              </Typography>
              <Button
                color="success"
                type="submit"
                className="bg-fill-lightYellow shadow-secondaryShadow font-sans"
                textClassName="text-primary-brand"
                variant="root"
                onClick={handleLogin}
                loading={loading}
                disabled={loading}
              >
                Sign Up
              </Button>
            </div>
          </form>
          {/* <div className="flex justify-between items-center">
            <div className="w-[40%] h-[1px] bg-[#f5f7f9]" />
            <Typography className="text-primary-grey">or</Typography>
            <div className="w-[40%] h-[1px] bg-[#f5f7f9]" />
          </div> */}
          {/* <div className="flex flex-col gap-2.5 x:gap-4">
            <Typography className="ml-[7px] text-[16px] font-semibold">Don’t have an account?</Typography>
            <Button onClick={() => navigateTo('/signup')} className="bg-[#e3f2f7]" variant="landingButton">
              Sign Up
            </Button>
          </div> */}
        </div>
      </div>

      <div className=" flex-col items-center  hidden x:flex self-end justify-start">
        <div className="flex items-center gap-3">
          <Link href="/terms">
            <a>
              <Typography
                className="leading-[1.88] font-semibold text-text-black hover:underline underline-offset-1 font-sans"
                variant="body2"
              >
                Terms of Use
              </Typography>
            </a>
          </Link>
          <Typography
            className="leading-[1.88] font-semibold text-text-black hover:underline underline-offset-1 font-sans"
            variant="body2"
          >
            •
          </Typography>
          <Link href="/privacy-policy">
            <a>
              <Typography
                className="leading-[1.88] font-semibold text-text-black hover:underline underline-offset-1 font-sans"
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
        <Typography className="leading-[2] text-text-black font-sans" variant="body2">
          © JatieVip, Inc. All rights reserved.
        </Typography>
      </div>
    </div>
  )
}

export default Step0
