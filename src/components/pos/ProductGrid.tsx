import type { Product } from '../../types'
import { Card } from '../ui/Card'
import { formatCurrency } from '../../utils/formatCurrency'

export const ProductGrid = ({ products }: { products: Product[] }) => (
  <div className='grid grid-cols-2 gap-4 xl:grid-cols-3'>
    {products.map((product) => (
      <Card key={product.id} className='p-3'>
        <div className='h-24 rounded-xl bg-surface-2' />
        <p className='mt-3 text-sm font-semibold'>{product.name}</p>
        <p className='text-sm text-text-muted'>{formatCurrency(product.price)}</p>
      </Card>
    ))}
  </div>
)
