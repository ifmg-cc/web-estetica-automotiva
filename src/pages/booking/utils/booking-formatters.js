export function getTodayLocalDate() {
    const today = new Date()

    const year = today.getFullYear()
    const month = String(today.getMonth() + 1).padStart(2, '0')
    const day = String(today.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
}

export function formatDate(date) {
    const [year, month, day] = date.split('-')
    return `${day}/${month}/${year}`
}

export function formatCurrency(value) {
    return value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    })
}

export function getServicePrice(price) {
    return Number(price.replace('R$', '').replaceAll('.', '').replace(',', '.').trim())
}
