const formatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export default function SummaryCards({ summary }) {
  if (!summary) return null;

  const cards = [
    { label: 'Saldo', value: summary.balance, tone: summary.balance >= 0 ? 'positive' : 'negative' },
    { label: 'Receitas', value: summary.income, tone: 'positive' },
    { label: 'Despesas', value: summary.expense, tone: 'negative' },
    { label: 'Taxa de economia', value: `${summary.savingsRate}%`, tone: 'neutral', isText: true },
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => (
        <div key={card.label} className="summary-card">
          <span className="summary-label">{card.label}</span>
          <span className={`summary-value summary-${card.tone}`}>
            {card.isText ? card.value : formatter.format(card.value)}
          </span>
        </div>
      ))}
    </div>
  );
}
