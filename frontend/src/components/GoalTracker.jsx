import { useState } from 'react';

const formatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export default function GoalTracker({ goals, onCreate, onContribute }) {
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');

  async function handleCreate(e) {
    e.preventDefault();
    if (!name || !targetAmount) return;
    await onCreate({ name, targetAmount: Number(targetAmount) });
    setName('');
    setTargetAmount('');
  }

  return (
    <div className="goal-tracker">
      {goals.length === 0 && <p className="empty-state">Você ainda não criou metas de economia.</p>}

      <div className="goal-list">
        {goals.map((goal) => {
          const progress = Math.min(100, (Number(goal.current_amount) / Number(goal.target_amount)) * 100);
          return (
            <div key={goal.id} className="goal-item">
              <div className="goal-header">
                <span>{goal.name}</span>
                <span className="goal-progress-label">{progress.toFixed(0)}%</span>
              </div>
              <div className="goal-bar">
                <div className="goal-bar-fill" style={{ width: `${progress}%` }} />
              </div>
              <div className="goal-footer">
                <span>
                  {formatter.format(goal.current_amount)} de {formatter.format(goal.target_amount)}
                </span>
                <button onClick={() => onContribute(goal.id, 100)}>+ R$100</button>
              </div>
            </div>
          );
        })}
      </div>

      <form className="goal-form" onSubmit={handleCreate}>
        <input
          placeholder="Nova meta (ex: Viagem)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          min="1"
          step="0.01"
          placeholder="Valor alvo"
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
          required
        />
        <button type="submit">Criar meta</button>
      </form>
    </div>
  );
}
