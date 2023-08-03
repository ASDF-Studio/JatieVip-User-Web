import { Button, VerifyCodeInput } from 'components'
import React, { Dispatch, useState } from 'react'
import { Typography } from '@mui/material'
import { LoginSteps, SignUpSteps } from 'types'
import { useAuth } from 'Contexts/Auth'
import { useNavigate } from 'hooks/UseRouter'
import Link from 'next/link'

type Props = {
  onChangeStep: Dispatch<SignUpSteps>
  phoneNumber: string
}

const Step2: React.FC<Props> = ({ onChangeStep, phoneNumber = '99032894' }): React.ReactElement => {
  const { verifyCode, updateUser } = useAuth()
  const { navigateTo } = useNavigate()
  const [code, setCode] = useState<string>('')
  const [loading, setLoading] = useState(false)

  const handleVerify = () => {
    try {
      setLoading(true)
      // verifyCode(phoneNumber, Number(code)).then(async ({ token }) => {
      //   setToken(token)
      //   const account = await AuthService.getAccount()
      //   updateUser(account)
      //   await navigateTo('/account')
      // })
      onChangeStep('step3')
    } catch (e) {
      console.log(e)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex max-w-[520px] mx-auto px-[26px] pt-20 x:pt-0 x:h-screen overflow-y-auto x:gap-[100px]  x:px-[28px] w-full flex-col x:justify-between pb-[28px] relative">
      <div />
      <div className="w-full x:w-[447px] mx-auto flex-col mt-[36px] x:mt-0">
        <div className="flex justify-center x:justify-start">
          <Typography variant="heading7" className="text-center font-rec x:text-left">
            Finish Sign Up
          </Typography>
        </div>

        <div className="flex flex-col mt-[44px] gap-5">
          <div className="flex flex-col gap-[9px]">
            <Typography variant="body2" className="font-semibold font-sans">
              Verification Code
            </Typography>
            <div className="flex flex-col">
              <Typography className="text-[#86949f] font-semibold font-sans" variant="body2">
                Please enter the verification code
              </Typography>
              <div className="flex">
                <Typography className="text-[#86949f] font-semibold font-sans" variant="body2">
                  that was sent to {`${phoneNumber}`}&nbsp;&nbsp;
                </Typography>
                <span onClick={() => onChangeStep('step1')} className="hover:cursor-pointer">
                  <Typography variant="body2" className=" text-primary-brand font-semibold font-sans">
                    Edit
                  </Typography>
                </span>
              </div>
            </div>
          </div>
          <VerifyCodeInput length={6} code={code} onChange={(cd) => setCode(cd)} />
        </div>
        <div className="flex flex-col mt-5">
          <Button
            onClick={handleVerify}
            disabled={code.length !== 6 || loading}
            loading={loading}
            className="bg-secondary-light-yellow shadow-secondaryShadow font-sans"
            textClassName="text-white"
            variant="fill"
          >
            Next
          </Button>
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

export default Step2
