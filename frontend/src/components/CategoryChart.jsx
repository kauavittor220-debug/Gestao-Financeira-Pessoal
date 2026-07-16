import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js';

ChartJS.register(ArcElement, Tooltip);

const PALETTE = ['#2a78d6', '#1baf7a', '#eda100', '#4a3aa7', '#e34948', '#e87ba4', '#eb6834', '#898781'];

export default function CategoryChart({ byCategory = [] }) {
  if (byCategory.length === 0) {
    return <p className="empty-state">Sem despesas categorizadas neste mês ainda.</p>;
  }

  const total = byCategory.reduce((sum, c) => sum + Number(c.total), 0);

  const data = {
    labels: byCategory.map((c) => c.category),
    datasets: [
      {
        data: byCategory.map((c) => Number(c.total)),
        backgroundColor: byCategory.map((c, i) => c.color || PALETTE[i % PALETTE.length]),
        borderColor: '#fff',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: { legend: { display: false } },
  };

  return (
    <div>
      <div
        className="chart-wrapper"
        role="img"
        aria-label={`Gráfico de rosca com despesas por categoria: ${byCategory
          .map((c) => `${c.category} ${((Number(c.total) / total) * 100).toFixed(0)}%`)
          .join(', ')}`}
      >
        <Doughnut data={data} options={options} />
      </div>
      <ul className="legend-list">
        {byCategory.map((c, i) => (
          <li key={c.category}>
            <span
              className="legend-swatch"
              style={{ background: c.color || PALETTE[i % PALETTE.length] }}
            />
            {c.category} — {((Number(c.total) / total) * 100).toFixed(0)}%
          </li>
        ))}
      </ul>
    </div>
  );
}
