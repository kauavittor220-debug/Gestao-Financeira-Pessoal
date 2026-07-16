const formatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const dateFormatter = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' });

export default function TransactionList({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return <p className="empty-state">Nenhum lançamento ainda. Adicione o primeiro ao lado.</p>;
  }

  return (
    <ul className="transaction-list">
      {transactions.map((t) => (
        <li key={t.id} className="transaction-row">
          <span className="transaction-date">{dateFormatter.format(new Date(t.occurred_on))}</span>
          <span className="transaction-desc">{t.description}</span>
          <span className={`transaction-amount ${t.type === 'income' ? 'positive' : 'negative'}`}>
            {t.type === 'income' ? '+' : '-'}
            {formatter.format(t.amount)}
          </span>
          <button
            className="transaction-delete"
            onClick={() => onDelete(t.id)}
            aria-label={`Excluir lançamento ${t.description}`}
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
}
