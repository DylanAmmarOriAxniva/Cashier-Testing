import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Transaction } from '../types'

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true)
      const { data, error: queryError } = await supabase
        .from('transactions')
        .select('*')
        .order('created_at', { ascending: false })

      if (queryError) {
        setError(queryError.message)
      } else {
        setTransactions(data ?? [])
      }
      setLoading(false)
    }

    fetchTransactions()
  }, [])

  return { transactions, loading, error }
}
