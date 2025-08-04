import { useMutation } from '@tanstack/vue-query'
import { api } from '@/libs/axios'
import { endpoint } from '@/api'
import type { AxiosError, AxiosResponse } from 'axios'

interface RequestBody {
  name: string
  price: number
  description: string
  stock_quantity: number
}

export const useCreateProduct = ({
  onSuccess,
  onError,
}: {
  onSuccess?: (data: AxiosResponse) => void
  onError?: (error: AxiosError) => void
}) => {
  return useMutation({
    mutationKey: ['create-product'],
    mutationFn: async (body: RequestBody) => {
      const response = await api.post(endpoint.createProduct, body)
      return response
    },
    onSuccess,
    onError,
  })
}
