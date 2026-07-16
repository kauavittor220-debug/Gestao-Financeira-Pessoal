import { useCallback, useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext.jsx';
import SummaryCards from '../components/SummaryCards.jsx';
import BalanceChart from '../components/BalanceChart.jsx';
import CategoryChart from '../components/CategoryChart.jsx';
import TransactionForm from '../components/TransactionForm.jsx';
import TransactionList from '../components/TransactionList.jsx';
import GoalTracker from '../components/GoalTracker.jsx';

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const [summary, setSummary] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAll = useCallback(async () => {
    try {
      const [summaryRes, transactionsRes, goalsRes] = await Promise.all([
        api.get('/dashboard/summary'),
        api.get('/transactions'),
        api.get('/goals'),
      ]);
      setSummary(summaryRes.data);
      setTransactions(transactionsRes.data.transactions);
      setGoals(goalsRes.data.goals);
    } catch (err) {
      setError('Não foi possível carregar seus dados. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  async function handleCreateTransaction(payload) {
    await api.post('/transactions', payload);
    await loadAll();
  }

  async function handleDeleteTransaction(id) {
    await api.delete(`/transactions/${id}`);
    await loadAll();
  }

  async function handleCreateGoal(payload) {
    await api.post('/goals', payload);
    await loadAll();
  }

  async function handleContributeGoal(id, amount) {
    await api.put(`/goals/${id}/contribute`, { amount });
    await loadAll();
  }

  if (loading) return <div className="page-loading">Carregando seu dashboard...</div>;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Olá, {user?.name?.split(' ')[0]} 👋</h1>
        <button className="logout-btn" onClick={logout}>
          Sair
        </button>
      </header>

      {error && <p className="auth-error">{error}</p>}

      <SummaryCards summary={summary} />

      <div className="dashboard-grid">
        <section className="panel">
          <h2>Evolução do saldo</h2>
          <BalanceChart monthly={summary?.monthly} />
        </section>
        <section className="panel">
          <h2>Despesas por categoria (mês atual)</h2>
          <CategoryChart byCategory={summary?.byCategory} />
        </section>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <h2>Novo lançamento</h2>
          <TransactionForm onSubmit={handleCreateTransaction} />
        </section>
        <section className="panel">
          <h2>Metas de economia</h2>
          <GoalTracker
            goals={goals}
            onCreate={handleCreateGoal}
            onContribute={handleContributeGoal}
          />
        </section>
      </div>

      <section className="panel">
        <h2>Últimos lançamentos</h2>
        <TransactionList transactions={transactions} onDelete={handleDeleteTransaction} />
      </section>
    </div>
  );
}
