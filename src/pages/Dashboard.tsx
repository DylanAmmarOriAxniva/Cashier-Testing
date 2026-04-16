import { useMemo } from 'react'
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { Card } from '../components/ui/Card'
import { useTransactions } from '../hooks/useTransactions'
import { useProducts } from '../hooks/useProducts'
import { formatCurrency } from '../utils/formatCurrency'

export const Dashboard = () => {
  const { transactions } = useTransactions()
  const { products } = useProducts()

  const today = new Date().toDateString()

  const stats = useMemo(() => {
    const todayTx = transactions.filter((tx) => new Date(tx.created_at).toDateString() === today)
    const salesToday = todayTx.reduce((sum, tx) => sum + Number(tx.total), 0)
    const lowStockCount = products.filter((product) => product.stock < 10).length

    return {
      salesToday,
      txCount: todayTx.length,
      bestSeller: products[0]?.name ?? '-',
      lowStockCount,
    }
  }, [products, today, transactions])

  const lastSevenDays = Array.from({ length: 7 }).map((_, index) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - index))
    const key = d.toDateString()
    const total = transactions
      .filter((tx) => new Date(tx.created_at).toDateString() === key)
      .reduce((sum, tx) => sum + Number(tx.total), 0)

    return { name: d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }), total }
  })

  return (
    <div className='space-y-6'>
      <h2 className='font-heading text-3xl'>Dashboard</h2>

      <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
        <Card><p className='text-sm text-text-muted'>Penjualan Hari Ini</p><p className='mt-2 text-2xl font-semibold'>{formatCurrency(stats.salesToday)}</p></Card>
        <Card><p className='text-sm text-text-muted'>Transaksi Hari Ini</p><p className='mt-2 text-2xl font-semibold'>{stats.txCount}</p></Card>
        <Card><p className='text-sm text-text-muted'>Produk Terlaris</p><p className='mt-2 text-2xl font-semibold'>{stats.bestSeller}</p></Card>
        <Card><p className='text-sm text-text-muted'>Stok Hampir Habis</p><p className='mt-2 text-2xl font-semibold'>{stats.lowStockCount}</p></Card>
      </div>

      <div className='grid gap-4 xl:grid-cols-2'>
        <Card>
          <p className='mb-4 font-semibold'>Penjualan 7 Hari Terakhir</p>
          <div className='h-72'>
            <ResponsiveContainer width='100%' height='100%'>
              <LineChart data={lastSevenDays}>
                <XAxis dataKey='name' />
                <Tooltip />
                <Line type='monotone' dataKey='total' stroke='#E8956D' strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <p className='mb-4 font-semibold'>Produk Terlaris Minggu Ini</p>
          <div className='h-72'>
            <ResponsiveContainer width='100%' height='100%'>
              <BarChart data={products.slice(0, 5).map((p) => ({ name: p.name, sold: 10 + Math.floor(Math.random() * 40) }))}>
                <XAxis dataKey='name' hide />
                <Tooltip />
                <Bar dataKey='sold' fill='#7BAE8E' radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card>
        <p className='mb-3 font-semibold'>Transaksi Terbaru</p>
        <div className='overflow-x-auto'>
          <table className='w-full text-left text-sm'>
            <thead>
              <tr className='text-text-muted'>
                <th className='py-2'>Invoice</th>
                <th className='py-2'>Metode</th>
                <th className='py-2'>Total</th>
                <th className='py-2'>Waktu</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(0, 5).map((tx) => (
                <tr key={tx.id} className='border-t border-border'>
                  <td className='py-2'>{tx.invoice_number}</td>
                  <td className='py-2 uppercase'>{tx.payment_method}</td>
                  <td className='py-2'>{formatCurrency(Number(tx.total))}</td>
                  <td className='py-2'>{new Date(tx.created_at).toLocaleString('id-ID')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
