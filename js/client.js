
function renderTable(containerId, arr) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let html = '<table><tr>';
  arr.forEach((val, i) => {

    if (i > 0 && i % 5 === 0) {
      html += '</tr><tr>';
    }
    html += `<td>${val.toFixed(3)}</td>`;
  });
  html += '</tr></table>';
  container.innerHTML = html;
}

if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
  fetch('/api/data')
    .then(res => res.json())
    .then(data => {
      // Сохраняем данные в браузере, чтобы передать на вторую страницу
      sessionStorage.setItem('labData', JSON.stringify(data));
      renderTable('table-container', data.rawArray);
    })
    .catch(err => console.error('Ошибка загрузки данных:', err));
}

if (window.location.pathname === '/result') {
  const data = JSON.parse(sessionStorage.getItem('labData'));
  if (data) {
    renderTable('table-container', data.sortedArray);
    const minElement = document.getElementById('min-value');
    if (minElement) {
      minElement.innerHTML = `<h3>Минимальный элемент: ${data.minVal.toFixed(3)}</h3>`;
    }
  } else {
    document.body.innerHTML += '<p>Данные не найдены. Вернитесь на главную.</p>';
  }
}