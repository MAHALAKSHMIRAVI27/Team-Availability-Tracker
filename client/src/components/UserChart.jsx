import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function UserChart({ available, busy, offline }) {

  const data = {
    labels: ["Available", "Busy", "Offline"],
    datasets: [
      {
        data: [available, busy, offline],
        backgroundColor: [
          "#16a34a",
          "#f59e0b",
          "#dc2626",
        ],
      },
    ],
  };

  return (
    <div
      style={{
        width: "350px",
        margin: "30px auto",
      }}
    >
      <Pie data={data} />
    </div>
  );
}

export default UserChart;