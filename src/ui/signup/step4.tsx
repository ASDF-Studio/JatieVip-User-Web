import { BasicSelect, Button, CustomDatePicker, Input, ProfilePicture, SingleSelect } from 'components'
import React, { useRef, useState } from 'react'
import { Typography } from '@mui/material'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useAuth } from 'Contexts/Auth'
import dayjs from 'dayjs'
import { countryData } from '../../constants'

type FormValues = {
  firstName: string
  lastName: string
  email: string
  birthDay: string
  gender: string
  isPublic: boolean
  imageURL: string
}

type Props = {
  values: any
  handleInputChange: any
  setFieldValue: any
  setFieldTouched: any
  errors: any
  touched: any
  onSumbit: any
}

const Step4: React.FC<Props> = ({
  handleInputChange,
  values,
  setFieldTouched,
  setFieldValue,
  errors,
  touched,
  onSumbit
}): React.ReactElement => {
  const inputRef = useRef<HTMLInputElement>(null)

  const [loading, setLoading] = useState<boolean>(false)
  const { firstName, lastName, email, phoneNumber, birthDay, gender, imageURL, location } = values

  const items = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
    { value: 'prefer', label: 'Prefer not to say' },
  ]

  const handleImageChange = async () => {
    const files = inputRef.current?.files

    if (files.length > 0) {
      setFieldValue('filePath', files[0])
      setFieldValue('imageURL', URL.createObjectURL(files[0]))
    }
  }

  return (
    <div className="flex max-w-[520px] h-screen overflow-y-auto mx-auto px-[26px] pt-20 x:pt-0 x:px-[28px] w-full flex-col gap-[107px] justify-between pb-[28px] relative">
      <div className="w-full x:w-[447px] mx-auto flex-col">
        <div className="flex mt-[28px] x:mt-[110px] flex-col gap-[12px] mb-[28px] x:mb-[50.5px]">
          <Typography variant="heading7" className="text-center font-rec x:text-left">
            Tell us more about yourself
          </Typography>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            onSumbit()
          }}
        >
          <div className="w-full mx-auto  flex flex-col">
            <div className="flex gap-[19px] items-center">
              <ProfilePicture url={imageURL} />
              <div className="flex flex-col font-rec gap-1.5">
                <Typography variant="bodyBold">Profile Picture</Typography>
                <input
                  className="hidden"
                  type="file"
                  accept="image/*"
                  ref={inputRef}
                  onChange={() => handleImageChange()}
                />
                <Button
                  onClick={() => {
                    inputRef.current.click()
                  }}
                  type="button"
                  variant="ghost"
                  disableRipple
                  className="w-[9.375rem]"
                  textClassName="text-border-yellow font-rec"
                >
                  Upload Picture
                </Button>
              </div>
            </div>

            <div className="flex flex-col mt-[30px]">
              <div className="flex flex-col font-rec gap-5">
                <Typography variant="subheadBold" className="text-primary-grey">
                  Basics
                </Typography>
                <Input
                  placeholder="First Name"
                  type="text"
                  name="firstName"
                  value={firstName}
                  helperText={touched.firstName && errors.firstName}
                  status={touched.firstName && errors.firstName ? 'error' : 'primary'}
                  onChange={handleInputChange}
                  className="rounded-lg font-rec py-[2px] px-3 bg-border-grey"
                />
                <Input
                  value={lastName}
                  name="lastName"
                  placeholder="Last Name"
                  type="text"
                  helperText={touched.lastName && errors.lastName}
                  status={touched.lastName && errors.lastName ? 'error' : 'primary'}
                  onChange={handleInputChange}
                  className="rounded-lg font-rec py-[2px] px-3 bg-border-grey"
                />
                <Input
                  value={email}
                  name="email"
                  placeholder="Email"
                  type="text"
                  helperText={touched.email && errors.email}
                  status={touched.email && errors.email ? 'error' : 'primary'}
                  onChange={handleInputChange}
                  className="rounded-lg font-rec py-[2px] px-3 bg-border-grey"
                />
                <div className="flex gap-5 justify-between">
                  <div className="max-w-[48%] w-full font-rec">
                    <CustomDatePicker
                      error={touched.birthDay && errors.birthDay}
                      date={birthDay}
                      onChange={(value) => {
                        setFieldValue('birthDay', dayjs(value).format('YYYY-MM-DD'))
                        setFieldTouched('birthDay', true)
                      }}
                    />
                  </div>
                  <div className="max-w-[48%] w-full">
                    <BasicSelect
                      error={false}
                      value={gender}
                      name="gender"
                      items={items}
                      onChange={(e) => {
                        setFieldTouched('gender', true)
                        handleInputChange(e)
                      }}
                    />
                  </div>
                </div>
                <div className="w-full">
                  <BasicSelect
                    error={touched?.gender && errors?.gender}
                    value={location}
                    name="Country"
                    items={countryData}
                    onChange={(e) => {
                      setFieldTouched('gender', true)
                      handleInputChange(e)
                    }}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-5 mt-[30px]">
                <Button
                  type="submit"
                  loading={loading}
                  disabled={loading}
                  variant="fill"
                  // onClick={formik.submitForm}
                  className="bg-secondary-light-yellow shadow-secondaryShadow"
                  textClassName="text-white"
                  disableRipple
                >
                  Finish
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>

      <div className=" flex-col items-center self-end justify-start hidden x:flex">
        <div className="flex items-center gap-3">
          <Link href="/terms">
            <a>
              <Typography className="leading-[1.88] font-semibold text-black font-sans" variant="body2">
                Terms of Use
              </Typography>
            </a>
          </Link>
          <Typography className="leading-[1.88] font-semibold text-black" variant="body2">
            •
          </Typography>
          <Link href="/privacy-policy">
            <a>
              <Typography className="leading-[1.88] font-semibold text-black font-sans" variant="body2">
                Privacy Policy
              </Typography>
            </a>
          </Link>
          <Typography className="leading-[1.88] font-semibold text-black" variant="body2">
            •
          </Typography>
          <Link href="/giveaway-terms">
            <a>
              <Typography className="leading-[1.88] font-semibold text-black font-sans" variant="body2">
                Giveaway Terms & Conditions
              </Typography>
            </a>
          </Link>
        </div>
        <Typography className="leading-[2] text-black font-sansy" variant="body2">
          © Jatie Vlogs LLC, Inc. All rights reserved.
        </Typography>
      </div>
    </div>
  )
}

export default Step4
