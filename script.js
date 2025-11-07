const ctx = document.getElementById('chart');
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [{
      label: 'Expenses',
      data: [12000, 9000, 14000, 10000, 8000]
    }]
  }
});

