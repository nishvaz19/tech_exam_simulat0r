fetch('/api/hello').then(r => r.json())
  .then(d => { document.getElementById('out').textContent = `Today: ${d.price} ${d.currency}`; })
  .catch(() => { document.getElementById('out').textContent = 'The price service did not answer.'; });
