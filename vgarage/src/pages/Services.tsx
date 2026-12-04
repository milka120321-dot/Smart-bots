import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { serviceFilters, services, type ServiceCategory } from '../data';

export function Services() {
  const [params] = useSearchParams();
  const initial = (params.get('cat') as ServiceCategory) || 'all';
  const [category, setCategory] = useState<ServiceCategory>(
    serviceFilters.some((f) => f.id === initial) ? initial : 'all',
  );

  const filtered = useMemo(
    () => (category === 'all' ? services : services.filter((s) => s.category === category)),
    [category],
  );

  return (
    <div className="page">
      <div className="page-title">
        <h1>Сервисы рядом</h1>
        <p className="muted">СТО, шины, заправки, мойка, эвакуатор и запчасти</p>
      </div>

      <div className="filters" role="tablist" aria-label="Категории">
        {serviceFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={`filter${category === filter.id ? ' active' : ''}`}
            onClick={() => setCategory(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="list">
        {filtered.map((service) => (
          <button key={service.id} className="list-item" type="button">
            <div className="icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
              {service.rating}
            </div>
            <div className="body">
              <strong>{service.name}</strong>
              <span>
                {service.distance} · {service.meta}
              </span>
            </div>
          </button>
        ))}
      </div>

      <p className="empty-note">Сейчас это демо-список. Потом подключим карту и реальные точки рядом с вами.</p>
    </div>
  );
}
