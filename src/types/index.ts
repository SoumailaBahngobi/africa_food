export interface Product {
  id: number
  name: string
  description: string
  price: string
  category: string
  image: string
  prepTime: string
  spicy: boolean
  popular: boolean
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  address?: string
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  total: number
  status: 'pending' | 'confirmed' | 'preparing' | 'delivered'
  createdAt: Date
}

export interface OrderItem {
  productId: number
  quantity: number
  price: number
}