// Shared data
const LABELS = ["Banana", "Apple", "Mango", "Grapes", "Kiwi"];
const VALUES = [3, 5, 2, 4, 1];
const COLORS = ["#ef4444", "#3b82f6", "#eab308", "#22c55e", "#a855f7"];

const baseOptions = {
  responsive: true,
  plugins: {
    legend: { position: "top" },
  },
};

// BAR
new Chart(document.getElementById("barChart"), {
  type: "bar",
  data: {
    labels: LABELS,
    datasets: [{ label: "Fruits", data: VALUES, backgroundColor: COLORS }],
  },
  options: baseOptions,
});

// PIE
new Chart(document.getElementById("pieChart"), {
  type: "pie",
  data: {
    labels: LABELS,
    datasets: [{ data: VALUES, backgroundColor: COLORS }],
  },
  options: baseOptions,
});

// DOUGHNUT
new Chart(document.getElementById("doughnutChart"), {
  type: "doughnut",
  data: {
    labels: LABELS,
    datasets: [{ data: VALUES, backgroundColor: COLORS }],
  },
  options: baseOptions,
});

// LINE
new Chart(document.getElementById("lineChart"), {
  type: "line",
  data: {
    labels: LABELS,
    datasets: [{
      label: "Fruits",
      data: VALUES,
      borderColor: "#3b82f6",
      backgroundColor: "#93c5fd",
      fill: true
    }],
  },
  options: baseOptions,
});

// RADAR
new Chart(document.getElementById("radarChart"), {
  type: "radar",
  data: {
    labels: LABELS,
    datasets: [{
      label: "Fruits",
      data: VALUES,
      backgroundColor: "rgba(59,130,246,0.2)",
      borderColor: "#3b82f6",
    }],
  },
  options: baseOptions,
});

// POLAR AREA
new Chart(document.getElementById("polarChart"), {
  type: "polarArea",
  data: {
    labels: LABELS,
    datasets: [{ data: VALUES, backgroundColor: COLORS }],
  },
  options: baseOptions,
});

// SCATTER
new Chart(document.getElementById("scatterChart"), {
  type: "scatter",
  data: {
    datasets: [{
      label: "Fruits",
      data: VALUES.map((v, i) => ({ x: i + 1, y: v })),
      backgroundColor: "#3b82f6",
    }],
  },
  options: baseOptions,
});

// BUBBLE
new Chart(document.getElementById("bubbleChart"), {
  type: "bubble",
  data: {
    datasets: [{
      label: "Fruits",
      data: VALUES.map((v, i) => ({ x: i + 1, y: v, r: v * 5 })),
      backgroundColor: "#ef4444",
    }],
  },
  options: baseOptions,
});