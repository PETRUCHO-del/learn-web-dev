import { Fragment } from 'react';

const labels = ['Мастер', 'Услуга', 'Дата и время', 'Контакты', 'Подтверждение'];

export default function Steps() {
  return (
    <nav className="steps" aria-label="Этапы записи">
      {labels.map((label, index) => (
        <Fragment key={label}>
          {index > 0 && <span className="step-line" aria-hidden="true" />}
          <span className={'step' + (index < 2 ? ' done' : index === 2 ? ' current' : '')}
            aria-current={index === 2 ? 'step' : undefined}>
            <span className="step-num">{index + 1}</span>
            <span className="step-text">{label}</span>
          </span>
        </Fragment>
      ))}
    </nav>
  );
}
