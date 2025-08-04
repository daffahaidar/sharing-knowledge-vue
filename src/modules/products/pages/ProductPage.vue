<script lang="ts" setup>
import ProductCard from '../components/ProductCard.vue'
import { formatRupiah } from '@/utils/rupiah'
import { useGetProduct } from '../queries/products'
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import * as z from 'zod'
import Button from '@/components/ui/button/Button.vue'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import Input from '@/components/ui/input/Input.vue'
import { useCreateProduct } from '../mutations/products'
import useRevalidateQuery from '@/composable/revalidate'

const { data, isPending } = useGetProduct()

const revalidate = useRevalidateQuery()

const { mutate, isPending: isCreating } = useCreateProduct({
  onSuccess: () => {
    console.log('Product created successfully')
    revalidate(['get-products'])
  },
  onError: (error) => {
    console.error('Error creating product:', error)
  },
})

const formSchema = toTypedSchema(
  z.object({
    name: z.string().min(2).max(50),
    description: z.string().min(5).max(200),
    price: z.number(),
    stock_quantity: z.number().min(0),
  }),
)

const { isFieldDirty, handleSubmit } = useForm({
  validationSchema: formSchema,
})

const onSubmit = handleSubmit((values) => {
  mutate(values)
})
</script>

<template>
  <div class="p-10">
    <form class="w-2/3 space-y-6" @submit="onSubmit">
      <FormField v-slot="{ componentField }" name="name" :validate-on-blur="!isFieldDirty">
        <FormItem>
          <FormLabel>Product Name</FormLabel>
          <FormControl>
            <Input type="text" placeholder="Product Name" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField v-slot="{ componentField }" name="description" :validate-on-blur="!isFieldDirty">
        <FormItem>
          <FormLabel>Description</FormLabel>
          <FormControl>
            <Input type="text" placeholder="Product description" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>

      <FormField v-slot="{ componentField }" name="price" :validate-on-blur="!isFieldDirty">
        <FormItem>
          <FormLabel>Price</FormLabel>
          <FormControl>
            <Input type="number" placeholder="10000" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <FormField
        v-slot="{ componentField }"
        name="stock_quantity"
        :validate-on-blur="!isFieldDirty"
      >
        <FormItem>
          <FormLabel>Stock Quantity</FormLabel>
          <FormControl>
            <Input type="number" placeholder="10" v-bind="componentField" />
          </FormControl>
          <FormMessage />
        </FormItem>
      </FormField>
      <Button type="submit">
        {{ isCreating ? 'Creating...' : 'Create Product' }}
      </Button>
    </form>
  </div>
  <div class="min-h-dvh flex justify-center items-center" v-if="isPending">
    <h1 class="text-4xl font-medium">Mengambil data dari backend...</h1>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-10" v-else>
    <ProductCard
      v-for="value in data"
      :key="value.id"
      :title="value.name"
      :description="value.description"
      :price="formatRupiah(value.price)"
    />
  </div>
</template>
