export type UserRole = 'admin' | 'kasir'

export interface Profile {
  id: string
  full_name: string | null
  role: UserRole
  avatar_url: string | null
  created_at: string
}

export interface Category {
  id: string
  name: string
  icon: string | null
  created_at: string
}

export interface Product {
  id: string
  name: string
  price: number
  stock: number
  category_id: string | null
  image_url: string | null
  barcode: string | null
  is_active: boolean
  created_at: string
  categories?: Pick<Category, 'name'> | null
}

export interface Transaction {
  id: string
  invoice_number: string
  cashier_id: string | null
  subtotal: number
  discount: number
  tax: number
  total: number
  payment_method: 'cash' | 'card' | 'qris' | null
  amount_paid: number | null
  change_amount: number | null
  status: string
  created_at: string
}

export interface TransactionItem {
  id: string
  transaction_id: string
  product_id: string
  product_name: string
  quantity: number
  unit_price: number
  subtotal: number
}
