import {
    formatDate,
    formatCurrency,
    getServicePrice,
} from '../utils/booking-formatters.js'

export default function BookingSummary({
    selectedServices,
    formData,
    total,
}) {
    return (
        <>
            <section>
                <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-semibold text-imperial-text">
                        Serviços selecionados
                    </h3>

                    <span className="rounded-full bg-imperial-gold/10 px-3 py-1 text-xs font-medium text-imperial-gold">
                        {selectedServices.length} serviço(s)
                    </span>
                </div>

                <div className="space-y-3">
                    {selectedServices.map((service) => (
                        <div
                            key={service.id}
                            className="rounded-lg border border-imperial-border bg-imperial-bg p-4"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div>
                                    <p className="font-medium text-imperial-text">
                                        {service.name} · {service.selectedVariant.label}
                                    </p>

                                    <p className="mt-1 text-sm text-imperial-muted">
                                        {formatDate(service.date)} às {service.time}
                                    </p>

                                    <p className="mt-1 text-xs text-imperial-muted">
                                        Duração: {service.selectedVariant.duration}
                                    </p>
                                </div>

                                <p className="shrink-0 font-medium text-imperial-text">
                                    {formatCurrency(getServicePrice(service.selectedVariant.price))}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="space-y-3">
                <h3 className="font-semibold text-imperial-text">
                    Dados pessoais
                </h3>

                <div className="rounded-lg border border-imperial-border bg-imperial-bg p-4 space-y-3">
                    <div>
                        <p className="text-xs text-imperial-muted">Nome completo</p>
                        <p className="font-medium text-imperial-text">
                            {formData.name}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-imperial-muted">Telefone</p>
                        <p className="font-medium text-imperial-text">
                            {formData.phone}
                        </p>
                    </div>
                </div>
            </section>

            <section className="space-y-3">
                <h3 className="font-semibold text-imperial-text">
                    Dados do veículo
                </h3>

                <div className="rounded-lg border border-imperial-border bg-imperial-bg p-4 space-y-3">
                    <div>
                        <p className="text-xs text-imperial-muted">
                            Modelo do veículo
                        </p>
                        <p className="font-medium text-imperial-text">
                            {formData.vehicle}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-imperial-muted">
                            Placa
                        </p>
                        <p className="font-medium text-imperial-text">
                            {formData.plate}
                        </p>
                    </div>
                </div>
            </section>

            <section className="rounded-lg border border-imperial-gold/40 bg-imperial-gold/10 p-4">
                <div className="flex items-center justify-between">
                    <span className="font-semibold text-imperial-text">
                        Valor total
                    </span>

                    <span className="text-xl font-bold text-imperial-gold">
                        {formatCurrency(total)}
                    </span>
                </div>
            </section>

            <p className="text-sm text-imperial-muted">
                Confira todas as informações. Ao continuar, você poderá
                encaminhar sua solicitação de agendamento ao estabelecimento.
            </p>
        </>
    )
}
