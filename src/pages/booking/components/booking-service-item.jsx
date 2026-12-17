export default function BookingServiceItem({
    service,
    errors,
    minDate,
    onScheduleChange,
    onVariantChange,
    onRemove,
}) {
    const { label, price, duration } = service.selectedVariant

    return (
        <div className="rounded-lg border border-imperial-border bg-imperial-bg p-4">
            <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                    <p className="font-medium text-imperial-text">
                        {service.name}
                    </p>

                    <p className="mt-1 text-sm text-imperial-muted">
                        {price} · {duration}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => onRemove(service.id)}
                    className="shrink-0 text-sm text-red-400 transition hover:text-red-300"
                >
                    Remover
                </button>
            </div>

            <div className="mb-3">
                <label
                    htmlFor={`variant-${service.id}`}
                    className="mb-2 block text-sm font-medium text-imperial-text"
                >
                    Opção do serviço
                </label>
                <select
                    id={`variant-${service.id}`}
                    value={label}
                    onChange={(event) => onVariantChange(service.id, event.target.value)}
                    className="w-full rounded-md border border-imperial-border bg-imperial-surface p-3 text-imperial-text"
                >
                    {service.variants.map((variant) => (
                        <option key={variant.label} value={variant.label}>
                            {variant.label} · {variant.price}
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                    <label
                        htmlFor={`date-${service.id}`}
                        className="mb-2 block text-sm font-medium text-imperial-text"
                    >
                        Data
                    </label>

                    <input
                        id={`date-${service.id}`}
                        type="date"
                        min={minDate}
                        value={service.date}
                        onChange={(event) =>
                            onScheduleChange(
                                service.id,
                                'date',
                                event.target.value
                            )
                        }
                        className="w-full rounded-md border border-imperial-border bg-imperial-surface p-3 text-imperial-text outline-none transition focus:border-imperial-gold"
                    />

                    {errors[`service-${service.id}-date`] && (
                        <p className="mt-1 text-sm text-red-400">
                            {errors[`service-${service.id}-date`]}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor={`time-${service.id}`}
                        className="mb-2 block text-sm font-medium text-imperial-text"
                    >
                        Horário
                    </label>

                    <input
                        id={`time-${service.id}`}
                        type="time"
                        value={service.time}
                        onChange={(event) =>
                            onScheduleChange(
                                service.id,
                                'time',
                                event.target.value
                            )
                        }
                        className="w-full rounded-md border border-imperial-border bg-imperial-surface p-3 text-imperial-text outline-none transition focus:border-imperial-gold"
                    />

                    {errors[`service-${service.id}-time`] && (
                        <p className="mt-1 text-sm text-red-400">
                            {errors[`service-${service.id}-time`]}
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}
