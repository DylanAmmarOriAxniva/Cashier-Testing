import { Modal } from '../ui/Modal'

export const PaymentModal = ({ open }: { open: boolean }) => (
  <Modal open={open}>
    <p className='font-semibold'>Pembayaran</p>
    <p className='mt-2 text-sm text-text-muted'>Modal pembayaran akan diisi saat implementasi POS lengkap.</p>
  </Modal>
)
