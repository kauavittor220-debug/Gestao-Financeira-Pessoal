import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

export default function BalanceChart({ monthly = [] }) {
  const months = [...new Set(monthly.map((m) => m.month))].sort();

  const balances = [];
  let running = 0;
  months.forEach((month) => {
    const income = Number(monthly.find((m) => m.month === month && m.type === 'income')?.total || 0);
    const expense = Number(monthly.find((m) => m.month === month && m.type === 'expense')?.total || 0);
    running += income - expense;
    balances.push(running);
  });

  const data = {
    labels: months,
    datasets: [
      {
        label: 'Saldo acumulado',
        data: balances,
        borderColor: '#0F6E56',
        backgroundColor: 'rgba(15,110,86,0.1)',
        fill: true,
        tension: 0.35,
        pointRadius: 3,
        pointBackgroundColor: '#0F6E56',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { ticks: { callback: (v) => `R$${v}` } },
      x: { grid: { display: false } },
    },
  };

  return (
    <div
      className="chart-wrapper"
      role="img"
      aria-label="Gráfico de linha mostrando a evolução do saldo acumulado nos últimos meses"
    >
      <Line data={data} options={options} />
    </div>
  );
}
