import { IProductNames } from 'services/types'

// export const SubsPLans = [
//   {
//     title: 'Monthly',
//     value: '$17.99',
//     weight: 1,
//     promo: '+ Free 1 Month',
//   },
//   {
//     title: '3-Months',
//     value: '$14.99/mo',
//     discountValue: '$44.97 Total',
//     weight: 3,
//     promo: '+ Free 3 Months',
//   },
//   {
//     title: '6-Months',
//     value: '$12.99/mo',
//     discountValue: '$77.94 Total',
//     weight: 6,
//     promo: '+ Free 6 Months',
//   },
//   {
//     title: '1 Year',
//     value: '$9.99/mo',
//     discountValue: '$119.88 Total',
//     weight: 12,
//     promo: '+ Free 12 Months',
//   },
// ]

export const SubsPLans = [
  {
    title: 'Monthly',
    value: '$9.99',
    weight: 1,
  },
  {
    title: 'Yearly',
    value: '$99',
    weight: 12,
    discountValue: 'Save $20.88 with Yearly plan',
  },
]

export * from './country'
