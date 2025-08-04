export function formatRupiah(nominal: number | undefined): string {
  if (nominal === undefined) {
    return ''
  }
  return nominal.toLocaleString('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  })
}
