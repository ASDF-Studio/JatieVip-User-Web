import { BasicSelect, Button, CustomDatePicker, Input, ProfilePicture, SingleSelect } from 'components'
import React, { useRef, useState } from 'react'
import { Typography } from '@mui/material'
import Link from 'next/link'
import { useFormik } from 'formik'
import { arrayBufferToBase64 } from 'utils/helper'
import axios from 'axios'
import { useRouter } from 'next/router'
import { ApiErrorResponse } from 'services/api'
import { updateProfileSchema } from 'utils/schema'
import { useAuth } from 'Contexts/Auth'
import dayjs from 'dayjs'
import { builtinDecode, getDimenstionSquare, imageToWebp, resize } from 'utils/image'

type FormValues = {
  firstName: string
  lastName: string
  email: string
  birthDay: string
  gender: string
  isPublic: boolean
  imageURL: string
}

const Step4: React.FC = (): React.ReactElement => {
  const { user } = useAuth()
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  const [loading, setLoading] = useState<boolean>(false)

  const formik = useFormik<FormValues>({
    initialValues: {
      firstName: user?.first_name || '',
      lastName: user?.last_name || '',
      email: user?.email || '',
      birthDay: user?.date_of_birth || '',
      gender: user?.gender,
      isPublic: user?.public || false,
      imageURL: user?.photo || null,
    },
    validationSchema: updateProfileSchema,
    onSubmit: async ({ lastName, firstName, email, birthDay, isPublic, imageURL, gender }) => {
      setLoading(true)
      try {
        await axios.post('/api/user/update', {
          last_name: lastName,
          first_name: firstName,
          email,
          date_of_birth: birthDay,
          public: isPublic,
          photo: imageURL,
          gender,
        })
        router.push('/dashboard')
      } catch (e) {
        if (e instanceof ApiErrorResponse) {
          if (e.statusCode === 401) {
            router.push('/login')
            // navigateTo('/login')
          }
          console.log(e)
        }
      } finally {
        setLoading(false)
      }
    },
  })

  const { setFieldTouched, setFieldValue, errors, touched } = formik

  const { firstName, lastName, email, birthDay, gender, isPublic, imageURL } = formik.values

  const handleImageChange = async () => {
    const files = inputRef.current?.files
    const resizedImage = {
      buffer: null,
      size: 0,
    }

    if (files.length > 0) {
      const imageData = await builtinDecode(files[0])
      const dimension = getDimenstionSquare(imageData.width, imageData.height)

      const response = await resize(imageData, {
        height: dimension.height,
        width: dimension.width,
        fitMethod: 'stretch',
        linearRGB: true,
        method: 'lanczos3',
        premultiply: true,
      })
      const image = await imageToWebp(response, true)
      resizedImage.buffer = image.image
      resizedImage.size = image.size
      const compressedImage = arrayBufferToBase64(resizedImage.buffer)
      setFieldValue('imageURL', `data:image/webp;base64, ${compressedImage}`)
    }
  }

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setFieldTouched(name, true, true)
    formik.setFieldValue(name, value)
  }

  const items = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
    { value: 'prefer', label: 'Prefer not to say' },
  ]

  const countries = [
    { value: 'Afghanistan', label: 'Afghanistan' },
    { value: 'Åland Islands', label: 'Åland Islands' },
    { value: 'Albania', label: 'Albania' },
    { value: 'Algeria', label: 'Algeria' },
    { value: 'American Samoa', label: 'American Samoa' },
    { value: 'Andorra', label: 'Andorra' },
    { value: 'Angola', label: 'Angola' },
    { value: 'Anguilla', label: 'Anguilla' },
    { value: 'Antarctica', label: 'Antarctica' },
    { value: 'Antigua and', label: 'Antigua and Barbuda' },
    { value: 'Argentina', label: 'Argentina' },
    { value: 'Armenia', label: 'Armenia' },
    { value: 'Aruba', label: 'Aruba' },
    { value: 'Australia', label: 'Australia' },
    { value: 'Austria', label: 'Austria' },
    { value: 'Azerbaijan', label: 'Azerbaijan' },
    { value: 'Bahamas', label: 'Bahamas' },
    { value: 'Bahrain', label: 'Bahrain' },
    { value: 'Bangladesh', label: 'Bangladesh' },
    { value: 'Barbados', label: 'Barbados' },
    { value: 'Belarus', label: 'Belarus' },
    { value: 'Belgium', label: 'Belgium' },
    { value: 'Belize', label: 'Belize' },
    { value: 'Benin', label: 'Benin' },
    { value: 'Bermuda', label: 'Bermuda' },
    { value: 'Bhutan', label: 'Bhutan' },
    { value: 'Bolivia', label: 'Bolivia, Plurinational State of' },
    { value: 'Bonaire,', label: 'Bonaire, Sint Eustatius and Saba' },
    { value: 'Bosnia', label: 'Bosnia and Herzegovina' },
    { value: 'Botswana', label: 'Botswana' },
    { value: 'Bouvet Island', label: 'Bouvet Island' },
    { value: 'Brazil', label: 'Brazil' },
    { value: 'British Indian', label: 'British Indian Ocean Territory' },
    { value: 'Brunei Darussalam', label: 'Brunei Darussalam' },
    { value: 'Bulgaria', label: 'Bulgaria'},
    { value: 'Burkina Faso', label: 'Burkina Faso' },
    { value: 'Burundi', label: 'Burundi' },
    { value: 'Cambodia', label: 'Cambodia' },
    { value: 'Cameroon', label: 'Cameroon' },
    { value: 'Canada', label: 'Canada' },
    { value: 'Cape Verde', label: 'Cape Verde' },
    { value: 'Cayman Islands', label: 'Cayman Islands' },
    { value: 'Central African', label: 'Central African Republic' },
    { value: 'Chad', label: 'Chad' },
    { value: 'Chile', label: 'Chile' },
    { value: 'China', label: 'China' },
    { value: 'Christmas Island', label: 'Christmas Island' },
    { value: 'Cocos (Keeling', label: 'Cocos (Keeling) Islands' },
    { value: 'Colombia', label: 'Colombia'},
    { value: 'Comoros', label: 'Comoros'},
    { value: 'Congo', label: 'Congo'},
    { value: 'Congo,', label: 'Congo, the Democratic Republic of the' },
    { value: 'Cook Islands', label: 'Cook Islands' },
    { value: 'Costa Rica', label: 'Costa Rica' },
    { value: "Côte d'Ivoire", label: "Côte d'Ivoire"},
    { value: 'Croatia', label: 'Croatia'},
    { value: 'Cuba', label: 'Cuba' },
    { value: 'Curaçao', label: 'Curaçao' },
    { value: 'Cyprus', label: 'Cyprus' },
    { value: 'Czech Republic', label: 'Czech Republic' },
    { value: 'Denmark', label: 'Denmark'},
    { value: 'Djibouti', label: 'Djibouti'},
    { value: 'Dominica', label: 'Dominica'},
    { value: 'Dominican Republic', label: 'Dominican Republic' },
    { value: 'Ecuador', label: 'Ecuador'},
    { value: 'Egypt', label: 'Egypt' },
    { value: 'El Salvador', label: 'El Salvador' },
    { value: 'Equatorial Guinea', label: 'Equatorial Guinea' },
    { value: 'Eritrea', label: 'Eritrea' },
    { value: 'Estonia', label: 'Estonia' },
    { value: 'Ethiopia', label: 'Ethiopia'},
    { value: 'Falkland Islands', label: 'Falkland Islands (Malvinas)' },
    { value: 'Faroe Islands', label: 'Faroe Islands' },
    { value: 'Fiji', label: 'Fiji'},
    { value: 'Finland', label: 'Finland' },
    { value: 'France', label: 'France' },
    { value: 'French Guiana', label: 'French Guiana' },
    { value: 'French Polynesia', label: 'French Polynesia' },
    { value: 'French Southern', label: 'French Southern Territories' },
    { value: 'Gabon', label: 'Gabon' },
    { value: 'Gambia', label: 'Gambia' },
    { value: 'Georgia', label: 'Georgia' },
    { value: 'Germany', label: 'Germany' },
    { value: 'Ghana', label: 'Ghana' },
    { value: 'Gibraltar', label: 'Gibraltar' },
    { value: 'Greece', label: 'Greece' },
    { value: 'Greenland', label: 'Greenland' },
    { value: 'Grenada', label: 'Grenada' },
    { value: 'Guadeloupe', label: 'Guadeloupe' },
    { value: 'Guam', label: 'Guam' },
    { value: 'Guatemala', label: 'Guatemala' },
    { value: 'Guernsey', label: 'Guernsey' },
    { value: 'Guinea', label: 'Guinea' },
    { value: 'Guinea-Bissau', label: 'Guinea-Bissau' },
    { value: 'Guyana', label: 'Guyana' },
    { value: 'Haiti', label: 'Haiti' },
    { value: 'Heard Island', label: 'Heard Island and McDonald Mcdonald Islands' },
    { value: 'Holy See', label: 'Holy See (Vatican City State)' },
    { value: 'Honduras', label: 'Honduras' },
    { value: 'Hong Kong', label: 'Hong Kong' },
    { value: 'Hungary', label: 'Hungary' },
    { value: 'Iceland', label: 'Iceland' },
    { value: 'India', label: 'India' },
    { value: 'Indonesia', label: 'Indonesia' },
    { value: 'Iran,', label: 'Iran, Islamic Republic of' },
    { value: 'Iraq', label: 'Iraq' },
    { value: 'Ireland', label: 'Ireland' },
    { value: 'Isle of', label: 'Isle of Man' },
    { value: 'Israel', label: 'Israel' },
    { value: 'Italy', label: 'Italy' },
    { value: 'Jamaica', label: 'Jamaica' },
    { value: 'Japan', label: 'Japan' },
    { value: 'Jersey', label: 'Jersey' },
    { value: 'Jordan', label: 'Jordan' },
    { value: 'Kazakhstan', label: 'Kazakhstan' },
    { value: 'Kenya', label: 'Kenya' },
    { value: 'Kiribati', label: 'Kiribati' },
    { value: 'Korea,', label: "Korea, Democratic People's Republic of" },
    { value: 'Korea,', label: 'Korea, Republic of' },
    { value: 'Kuwait', label: 'Kuwait' },
    { value: 'Kyrgyzstan', label: 'Kyrgyzstan' },
    { value: 'Lao People', label: "Lao People's Democratic Republic" },
    { value: 'Latvia', label: 'Latvia' },
    { value: 'Lebanon', label: 'Lebanon' },
    { value: 'Lesotho', label: 'Lesotho' },
    { value: 'Liberia', label: 'Liberia' },
    { value: 'Libya', label: 'Libya' },
    { value: 'Liechtenstein', label: 'Liechtenstein' },
    { value: 'Lithuania', label: 'Lithuania' },
    { value: 'Luxembourg', label: 'Luxembourg' },
    { value: 'Macao', label: 'Macao' },
    { value: 'Macedonia,', label: 'Macedonia, the Former Yugoslav Republic of' },
    { value: 'Madagascar', label: 'Madagascar' },
    { value: 'Malawi', label: 'Malawi' },
    { value: 'Malaysia', label: 'Malaysia' },
    { value: 'Maldives', label: 'Maldives' },
    { value: 'Mali', label: 'Mali' },
    { value: 'Malta', label: 'Malta' },
    { value: 'Marshall Islands', label: 'Marshall Islands' },
    { value: 'Martinique', label: 'Martinique' },
    { value: 'Mauritania', label: 'Mauritania' },
    { value: 'Mauritius', label: 'Mauritius' },
    { value: 'Mayotte', label: 'Mayotte' },
    { value: 'Mexico', label: 'Mexico' },
    { value: 'Micronesia,', label: 'Micronesia, Federated States of' },
    { value: 'Moldova,', label: 'Moldova, Republic of' },
    { value: 'Monaco', label: 'Monaco' },
    { value: 'Mongolia', label: 'Mongolia' },
    { value: 'Montenegro', label: 'Montenegro' },
    { value: 'Montserrat', label: 'Montserrat' },
    { value: 'Morocco', label: 'Morocco' },
    { value: 'Mozambique', label: 'Mozambique' },
    { value: 'Myanmar', label: 'Myanmar' },
    { value: 'Namibia', label: 'Namibia' },
    { value: 'Nauru', label: 'Nauru' },
    { value: 'Nepal', label: 'Nepal' },
    { value: 'Netherlands', label: 'Netherlands' },
    { value: 'New Caledonia', label: 'New Caledonia' },
    { value: 'New Zealand', label: 'New Zealand' },
    { value: 'Nicaragua', label: 'Nicaragua' },
    { value: 'Niger', label: 'Niger' },
    { value: 'Nigeria', label: 'Nigeria' },
    { value: 'Niue', label: 'Niue' },
    { value: 'Norfolk Island', label: 'Norfolk Island' },
    { value: 'Northern Mariana', label: 'Northern Mariana Islands' },
    { value: 'Norway', label: 'Norway' },
    { value: 'Oman', label: 'Oman' },
    { value: 'Pakistan', label: 'Pakistan' },
    { value: 'Palau', label: 'Palau' },
    { value: 'Palestine,', label: 'Palestine, State of' },
    { value: 'Panama', label: 'Panama' },
    { value: 'Papua New', label: 'Papua New Guinea' },
    { value: 'Paraguay', label: 'Paraguay' },
    { value: 'Peru', label: 'Peru' },
    { value: 'Philippines', label: 'Philippines' },
    { value: 'Pitcairn', label: 'Pitcairn' },
    { value: 'Poland', label: 'Poland' },
    { value: 'Portugal', label: 'Portugal' },
    { value: 'Puerto Rico', label: 'Puerto Rico' },
    { value: 'Qatar', label: 'Qatar' },
    { value: 'Réunion', label: 'Réunion' },
    { value: 'Romania', label: 'Romania' },
    { value: 'Russian Federation', label: 'Russian Federation' },
    { value: 'Rwanda', label: 'Rwanda' },
    { value: 'Saint Barthélemy', label: 'Saint Barthélemy' },
    { value: 'Saint Helena', label: 'Saint Helena, Ascension and Tristan da Cunha' },
    { value: 'Saint Kitts', label: 'Saint Kitts and Nevis' },
    { value: 'Saint Lucia', label: 'Saint Lucia' },
    { value: 'Saint Martin', label: 'Saint Martin (French part)' },
    { value: 'Saint Pierre', label: 'Saint Pierre and Miquelon' },
    { value: 'Saint Vincent', label: 'Saint Vincent and the Grenadines' },
    { value: 'Samoa', label: 'Samoa' },
    { value: 'San Marino', label: 'San Marino' },
    { value: 'Sao Tome', label: 'Sao Tome and Principe' },
    { value: 'Saudi Arabia', label: 'Saudi Arabia' },
    { value: 'Senegal', label: 'Senegal' },
    { value: 'Serbia', label: 'Serbia' },
    { value: 'Seychelles', label: 'Seychelles' },
    { value: 'Sierra Leone', label: 'Sierra Leone' },
    { value: 'Singapore', label: 'Singapore' },
    { value: 'Sint Maarten', label: 'Sint Maarten (Dutch part)' },
    { value: 'Slovakia', label: 'Slovakia' },
    { value: 'Slovenia', label: 'Slovenia' },
    { value: 'Solomon Islands', label: 'Solomon Islands' },
    { value: 'Somalia', label: 'Somalia' },
    { value: 'South Africa', label: 'South Africa' },
    { value: 'South Georgia', label: 'South Georgia and the South Sandwich Islands' },
    { value: 'South Sudan', label: 'South Sudan' },
    { value: 'Spain', label: 'Spain' },
    { value: 'Sri Lanka', label: 'Sri Lanka' },
    { value: 'Sudan', label: 'Sudan' },
    { value: 'Suriname', label: 'Suriname' },
    { value: 'Svalbard and', label: 'Svalbard and Jan Mayen' },
    { value: 'Swaziland', label: 'Swaziland' },
    { value: 'Sweden', label: 'Sweden' },
    { value: 'Switzerland', label: 'Switzerland' },
    { value: 'Syrian Arab', label: 'Syrian Arab Republic' },
    { value: 'Taiwan,', label: 'Taiwan, Province of China' },
    { value: 'Tajikistan', label: 'Tajikistan' },
    { value: 'Tanzania,', label: 'Tanzania, United Republic of' },
    { value: 'Thailand', label: 'Thailand' },
    { value: 'Timor-Leste', label: 'Timor-Leste' },
    { value: 'Togo', label: 'Togo' },
    { value: 'Tokelau', label: 'Tokelau' },
    { value: 'Tonga', label: 'Tonga' },
    { value: 'Trinidad and', label: 'Trinidad and Tobago' },
    { value: 'Tunisia', label: 'Tunisia' },
    { value: 'Turkey', label: 'Turkey' },
    { value: 'Turkmenistan', label: 'Turkmenistan' },
    { value: 'Turks and', label: 'Turks and Caicos Islands' },
    { value: 'Tuvalu', label: 'Tuvalu' },
    { value: 'Uganda', label: 'Uganda' },
    { value: 'Ukraine', label: 'Ukraine' },
    { value: 'United Arab', label: 'United Arab Emirates' },
    { value: 'United Kingdom', label: 'United Kingdom' },
    { value: 'United States', label: 'United States' },
    { value: 'United States', label: 'United States Minor Outlying Islands' },
    { value: 'Uruguay', label: 'Uruguay' },
    { value: 'Uzbekistan', label: 'Uzbekistan' },
    { value: 'Vanuatu', label: 'Vanuatu' },
    { value: 'Venezuela,', label: 'Venezuela, Bolivarian Republic of' },
    { value: 'Viet Nam', label: 'Viet Nam' },
    { value: 'Virgin Islands', label: 'Virgin Islands, British' },
    { value: 'Virgin Islands', label: 'Virgin Islands, U.S.' },
    { value: 'Wallis and', label: 'Wallis and Futuna' },
    { value: 'Western Sahara', label: 'Western Sahara' },
    { value: 'Yemen', label: 'Yemen' },
    { value: 'Zambia', label: 'Zambia' },
    { value: 'Zimbabwe', label: 'Zimbabwe' },
  ]

  return (
    <div className="flex max-w-[520px] h-screen overflow-y-auto mx-auto px-[26px] x:px-[28px] w-full flex-col gap-[107px] justify-between pb-[28px] relative">
      <div className="w-full x:w-[447px] mx-auto flex-col">
        <div className="flex mt-[28px] x:mt-[110px] flex-col gap-[12px] mb-[28px] x:mb-[50.5px]">
          <Typography variant="heading7" className="text-center font-rec x:text-left">
            Tell us more about yourself
          </Typography>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            formik.submitForm()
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
                      error={touched.gender && errors.gender}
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
                      error={touched.gender && errors.gender}
                      value={gender}
                      name="Country"
                      items={countries}
                      onChange={(e) => {
                        setFieldTouched('gender', true)
                        handleInputChange(e)
                      }}
                    />
                  </div>
              </div>
              <div className="flex flex-col gap-5 mt-[30px]">
                {/* <Typography variant="subheadBold" className="text-primary-grey">
                  Profile Type
                </Typography>
                <div className="flex gap-5 justify-between">
                  <SingleSelect
                    className="max-w-[214px]"
                    selected={isPublic}
                    icon={
                      <div className="flex justify-center items-center w-[20px] h-[20px]  bg-border-blue rounded-full">
                        <div className="bg-white w-[10px] h-[10px] rounded-full">
                          <img src="/assets/svg/earth-americas.svg" className="w-[10px] h-[10px]" alt="world icon" />
                        </div>
                      </div>
                    }
                    text="Public"
                    onClick={() => setFieldValue('isPublic', true)}
                  />
                  <SingleSelect
                    className="max-w-[214px]"
                    selected={!isPublic}
                    icon={
                      <div className="flex justify-center items-center w-[20px] h-[20px]  bg-border-blue rounded-full">
                        <img src="/assets/svg/lock.svg" className="w-2.5 h-2.5" alt="lock icon" />
                      </div>
                    }
                    text="Private"
                    onClick={() => setFieldValue('isPublic', false)}
                  />
                </div> */}
                <Button
                  type="submit"
                  loading={loading}
                  disabled={loading}
                  variant="fill"
                  onClick={formik.submitForm}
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
              <Typography className="leading-[1.88] font-semibold text-black" variant="body2">
                Terms of service
              </Typography>
            </a>
          </Link>
          <Typography className="leading-[1.88] font-semibold text-black" variant="body2">
            •
          </Typography>
          <Link href="/privacy-policy">
            <a>
              <Typography className="leading-[1.88] font-semibold text-black" variant="body2">
                Privacy Policy
              </Typography>
            </a>
          </Link>
        </div>
        <Typography className="leading-[2] text-black" variant="body2">
          © Move, Inc. All rights reserved.
        </Typography>
      </div>
    </div>
  )
}

export default Step4
