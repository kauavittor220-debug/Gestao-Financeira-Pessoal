import { useState } from 'react';

export default function TransactionForm({ onSubmit }) {
  const [type, setType] = useState('expense');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [occurredOn, setOccurredOn] = useState(() => new Date().toISOString().slice(0, 10));
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!description || !amount) return;
    setSubmitting(true);
    try {
      await onSubmit({ type, description, amount: Number(amount), occurredOn });
      setDescription('');
      setAmount('');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Tipo
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="expense">Despesa</option>
            <option value="income">Receita</option>
          </select>
        </label>
        <label>
          Data
          <input type="date" value={occurredOn} onChange={(e) => setOccurredOn(e.target.value)} />
        </label>
      </div>
      <label>
        Descrição
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ex: Supermercado, Salário, Uber..."
          required
        />
      </label>
      <label>
        Valor (R$)
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0,00"
          required
        />
      </label>
      <button type="submit" disabled={submitting}>
        {submitting ? 'Salvando...' : 'Adicionar lançamento'}
      </button>
    </form>
  );
}
