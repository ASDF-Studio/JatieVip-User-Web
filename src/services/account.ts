import { IUser } from './types'
import rest from './api'
import { keys } from 'lodash'

type UpdateUserParams = Partial<IUser> & { jwttoken: string }

const Service = {
  updateAccount: (body: UpdateUserParams) =>
    rest.put<IUser>('auth/me', {
      body,
      jwttoken: body.jwttoken,
    }),
  updateUser: (body: any) => {
    const formData = new FormData()
    const bodyKey = keys(body)

    bodyKey.forEach((key) => {
      if (key === 'filePath' && body[key]) {
        formData.append('myimage', body[key], body[key].name)
      } else {
        formData.append(key, body[key])
      }
    })

    return rest.post('/auth/updateuser', {
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
}

export default Service
