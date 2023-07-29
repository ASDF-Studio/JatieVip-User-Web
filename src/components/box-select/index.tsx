import { Typography } from '@mui/material'
// eslint-disable-next-line import/no-cycle
import { Button } from 'components'
import { Dispatch, FC, ReactElement, SetStateAction } from 'react'
import { ISelectedProduct } from 'services/types'
import { Circle } from '../circle'

type BoxSelect = {
  title: string
  value: string
  discountValue?: string
  weight?: number
  promo?: string
}

type Props = {
  onChange?: Dispatch<SetStateAction<ISelectedProduct>>
  data: BoxSelect[]
  classname?: string
  gap?: string
  selected?: ISelectedProduct
  defualtValue?: number
}

export const BoxSelect: FC<Props> = ({ onChange = undefined, data, classname = '', gap, selected }): ReactElement => {
  return (
    <div className={`flex flex-col sm:flex-row w-full items-center ${gap}`}>
      {data &&
        data.map(({ weight, title, value, promo, discountValue = null }, index) => {
          return (
            <div
              key={index}
              onClick={() => onChange(data[index] as ISelectedProduct)}
              className={`h-[130px] w-full rounded-lg flex gap-[1.188rem] items-center pl-[2.125rem] hover:cursor-pointer ${[
                weight === selected?.weight && 'border-2 border-border-yellow shadow-boxSelect',
                classname,
              ].join(' ')}`}
            >
              <Circle checked={weight === selected?.weight} />
              <div className="flex flex-col gap-py">
                <Typography variant="body4" className='font-sans'>{title}</Typography>
                {/* <Button loading={false} disabled className="w-full h-[25px] text-[#9381FF] bg-[#EAF5F9]">
                  <Typography className="text-[12px]" variant="body4">
                    {promo}
                  </Typography>
                </Button> */}

                <div className="flex flex-row gap-1">
                  <Typography className="text-fill-grey leading-normal" variant="body4">
                    {value}
                  </Typography>
                  {discountValue && (
                    <Typography className="text-text-yellow font-sans text-[13px] font-normal -tracking-[.5px]">
                      {discountValue}
                    </Typography>
                  )}
                </div>
              </div>
            </div>
          )
        })}
    </div>
  )
}

export * from './single-select'
