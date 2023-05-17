import * as yup from 'yup'

export const updateProfileSchema = yup.object({
  firstName: yup
    .string()
    .max(15, 'First name must be at most 15 characters')
    .matches(/^([A-Za-z])+$/, 'First name must not contain special characters and whitespaces')
    .required('required field'),
  lastName: yup
    .string()
    .max(15, 'Last name must be at most 15 characters')
    .matches(/^([A-Za-z])+$/, 'Last name must not contain special characters and whitespaces')
    .required('required field'),
  email: yup
    .string()
    .max(30, 'Email address must be at most 30 characters')
    .matches(/^([a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,})+$/, 'Email must contain correct format')
    .required('required field'),
  birthDay: yup.string().required('required field'),
  gender: yup.string().required('required field'),
})

export const loginSchema = yup.object({
  phoneNumber: yup.string().required('required field'),
  code: yup.string().required('required field'),
})

export const updateUserNameSchema = yup.object({
  username: yup
    .string()
    .trim()
    .max(15)
    .matches(/^\S*$/, 'username must not contain whitespaces')
    .required('required field'),
})
