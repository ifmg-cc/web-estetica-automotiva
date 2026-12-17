import BookingServiceItem from './booking-service-item.jsx'
import { getTodayLocalDate } from '../utils/booking-formatters.js'

export default function BookingForm({
    selectedServices,
    formData,
    validationErrors,
    onScheduleChange,
    onVariantChange,
    onFormChange,
    onRemoveService,
}) {
    return (
        <>
            <section>
                <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-semibold text-imperial-text">
                        Serviços selecionados
                    </h3>

                    <span aria-live="polite" className="rounded-full bg-imperial-gold/10 px-3 py-1 text-xs font-medium text-imperial-gold">
                        {selectedServices.length} serviço(s)
                    </span>
                </div>

                {selectedServices.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-imperial-border bg-imperial-bg p-5 text-center">
                        <p className="font-medium text-imperial-text">
                            Nenhum serviço selecionado
                        </p>
                        <p className="mt-1 text-sm text-imperial-muted">
                            Feche esta janela e escolha os serviços no catálogo.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {selectedServices.map((service) => (
                            <BookingServiceItem
                                key={service.id}
                                service={service}
                                errors={validationErrors}
                                minDate={getTodayLocalDate()}
                                onScheduleChange={onScheduleChange}
                                onVariantChange={onVariantChange}
                                onRemove={onRemoveService}
                            />
                        ))}
                    </div>
                )}

                {validationErrors.services && (
                    <p className="mt-2 text-sm text-red-400">
                        {validationErrors.services}
                    </p>
                )}
            </section>

            <section className="space-y-4">
                <div>
                    <h3 className="font-semibold text-imperial-text">
                        Dados pessoais
                    </h3>

                    <p className="mt-1 text-sm text-imperial-muted">
                        Informe seus dados para identificação.
                    </p>
                </div>

                <div>
                    <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-imperial-text"
                    >
                        Nome completo
                    </label>

                    <input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(event) =>
                            onFormChange('name', event.target.value)
                        }
                        placeholder="Digite seu nome completo"
                        className="w-full rounded-md border border-imperial-border bg-imperial-bg p-3 text-imperial-text outline-none transition focus:border-imperial-gold"
                    />

                    {validationErrors.name && (
                        <p className="mt-1 text-sm text-red-400">
                            {validationErrors.name}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-medium text-imperial-text"
                    >
                        Telefone
                    </label>

                    <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(event) =>
                            onFormChange('phone', event.target.value)
                        }
                        placeholder="(00) 00000-0000"
                        className="w-full rounded-md border border-imperial-border bg-imperial-bg p-3 text-imperial-text outline-none transition focus:border-imperial-gold"
                    />

                    {validationErrors.phone && (
                        <p className="mt-1 text-sm text-red-400">
                            {validationErrors.phone}
                        </p>
                    )}
                </div>
            </section>

            <section className="space-y-4">
                <div>
                    <h3 className="font-semibold text-imperial-text">
                        Dados do veículo
                    </h3>

                    <p className="mt-1 text-sm text-imperial-muted">
                        Informe os dados do veículo que receberá os serviços.
                    </p>
                </div>

                <div>
                    <label
                        htmlFor="vehicle"
                        className="mb-2 block text-sm font-medium text-imperial-text"
                    >
                        Modelo do veículo
                    </label>

                    <input
                        id="vehicle"
                        type="text"
                        value={formData.vehicle}
                        onChange={(event) =>
                            onFormChange('vehicle', event.target.value)
                        }
                        placeholder="Ex.: Honda Civic"
                        className="w-full rounded-md border border-imperial-border bg-imperial-bg p-3 text-imperial-text outline-none transition focus:border-imperial-gold"
                    />

                    {validationErrors.vehicle && (
                        <p className="mt-1 text-sm text-red-400">
                            {validationErrors.vehicle}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="plate"
                        className="mb-2 block text-sm font-medium text-imperial-text"
                    >
                        Placa do veículo
                    </label>

                    <input
                        id="plate"
                        type="text"
                        value={formData.plate}
                        onChange={(event) =>
                            onFormChange('plate', event.target.value)
                        }
                        placeholder="Ex.: ABC1D23"
                        className="w-full rounded-md border border-imperial-border bg-imperial-bg p-3 text-imperial-text outline-none transition focus:border-imperial-gold"
                    />

                    {validationErrors.plate && (
                        <p className="mt-1 text-sm text-red-400">
                            {validationErrors.plate}
                        </p>
                    )}
                </div>
            </section>
        </>
    )
}
