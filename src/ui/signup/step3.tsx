import { Button, Input } from 'components'
import React, { Dispatch, useEffect, useState } from 'react'
import { Typography } from '@mui/material'
import { SignUpSteps } from 'types'
import Link from 'next/link'

type Props = {
  onChangeStep: Dispatch<SignUpSteps>
  username: string
  handleInputChange: any
  errors: any
}

const Step1: React.FC<Props> = ({ onChangeStep, username, handleInputChange, errors }): React.ReactElement => {
  const [error, setError] = useState(false)

  useEffect(() => {
    if (username.trim().length > 3) {
      setError(false)
    }
  }, [username])

  const handleSumbit = () => {
    if (username.length < 3) {
      setError(true)

      return
    }

    onChangeStep('step2')
  }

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
              handleSumbit()
            }}
          >
            <div className="flex font-rec flex-col gap-4">
              <Input
                focus
                placeholder="@Username"
                name="username"
                value={username}
                onChange={(e) => {
                  handleInputChange(e)
                }}
                className="rounded-lg py-[2px] px-3 bg-border-grey font-sans"
                status={error && 'error'}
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
                // onClick={handleSumbit}
                // loading={loading}
                // disabled={error}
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
