import { getTodayLocalDate } from './booking-formatters.js'

// HORÁRIOS OFICIAIS DE FUNCIONAMENTO
// Os agendamentos podem começar até às 18h,
// mesmo que o serviço termine depois desse horário.
const BUSINESS_HOURS = {
    0: null, // Domingo: fechado
    1: { open: '09:00', lastStart: '18:00' },
    2: { open: '09:00', lastStart: '18:00' },
    3: { open: '09:00', lastStart: '18:00' },
    4: { open: '09:00', lastStart: '18:00' },
    5: { open: '09:00', lastStart: '18:00' },
    6: { open: '09:00', lastStart: '18:00' },
}

function timeToMinutes(time) {
    const [hours, minutes] = time.split(':').map(Number)
    return hours * 60 + minutes
}

export function validateBooking(formData, selectedServices) {
    const errors = {}
    const today = getTodayLocalDate()
    const scheduledServices = []

    // Validação dos dados pessoais e do veículo
    if (!formData.name.trim()) {
        errors.name = 'Informe seu nome completo.'
    }

    const phoneDigits = formData.phone.replace(/\D/g, '')

    if (!phoneDigits) {
        errors.phone = 'Informe seu telefone.'
    } else if (phoneDigits.length < 10 || phoneDigits.length > 11) {
        errors.phone = 'Informe um telefone válido com DDD.'
    }

    if (!formData.vehicle.trim()) {
        errors.vehicle = 'Informe o modelo do veículo.'
    }

    if (!formData.plate.trim()) {
        errors.plate = 'Informe a placa do veículo.'
    }

    // Exige pelo menos um serviço
    if (selectedServices.length === 0) {
        errors.services = 'Selecione pelo menos um serviço.'
    }

    // Validação da data e do horário de cada serviço
    selectedServices.forEach((service) => {
        const errorKey = `service-${service.id}`

        if (!service.date) {
            errors[`${errorKey}-date`] = 'Selecione uma data.'
        } else if (service.date < today) {
            errors[`${errorKey}-date`] =
                'Não é possível agendar em uma data passada.'
        }

        if (!service.time) {
            errors[`${errorKey}-time`] = 'Selecione um horário.'
        }

        if (!service.date || !service.time || service.date < today) {
            return
        }

        const [year, month, day] = service.date.split('-').map(Number)
        const weekday = new Date(year, month - 1, day).getDay()
        const businessHours = BUSINESS_HOURS[weekday]

        if (!businessHours) {
            errors[`${errorKey}-date`] =
                'O estabelecimento não funciona neste dia.'
            return
        }

        const startTime = timeToMinutes(service.time)
        const openingTime = timeToMinutes(businessHours.open)
        const lastStartTime = timeToMinutes(businessHours.lastStart)
        const duration = service.selectedVariant.durationMinutes

        if (startTime < openingTime) {
            errors[`${errorKey}-time`] =
                `O expediente começa às ${businessHours.open}.`
            return
        }

        if (startTime > lastStartTime) {
            errors[`${errorKey}-time`] =
                `O último horário disponível é às ${businessHours.lastStart}.`
            return
        }

        if (!Number.isFinite(duration) || duration <= 0) {
            errors[`${errorKey}-time`] =
                'Não foi possível identificar a duração deste serviço.'
            return
        }

        const endTime = startTime + duration

        scheduledServices.push({
            id: service.id,
            name: service.name,
            date: service.date,
            startTime,
            endTime,
        })
    })

    // Verifica se os horários dos serviços se sobrepõem
    for (let i = 0; i < scheduledServices.length; i++) {
        for (let j = i + 1; j < scheduledServices.length; j++) {
            const first = scheduledServices[i]
            const second = scheduledServices[j]

            if (
                first.date === second.date &&
                first.startTime < second.endTime &&
                second.startTime < first.endTime
            ) {
                errors[`service-${first.id}-time`] =
                    'Este horário conflita com outro serviço selecionado.'

                errors[`service-${second.id}-time`] =
                    'Este horário conflita com outro serviço selecionado.'
            }
        }
    }

    return errors
}
