(() => {
  const form = document.getElementById('comparison');
  const difference = document.getElementById('difference');
  const money = new Intl.NumberFormat('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const fields = [...form.querySelectorAll('input')];
  function calculate(id) {
    const inputs = fields.filter(input => input.dataset.field.startsWith(id));
    const [quantity, unit, pack, setup, freight] = inputs.map(input => input.valueAsNumber);
    const total = quantity * (unit + pack) + setup + freight;
    const valid = inputs.every(input => input.validity.valid) && Number.isFinite(total) && Number.isSafeInteger(quantity);
    const cost = total / quantity;
    document.getElementById('total-' + id).value = valid ? money.format(total) : '—';
    document.getElementById('unit-' + id).value = valid ? money.format(cost) : '—';
    return valid ? cost : null;
  }
  form.addEventListener('input', () => {
    difference.textContent = '';
    calculate('A');
    calculate('B');
  });
  form.addEventListener('reset', () => {
    difference.textContent = '';
    form.querySelectorAll('output').forEach(output => { output.value = '—'; });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const a = calculate('A'), b = calculate('B');
    if (a === null || b === null) {
      difference.textContent = 'Check the quantities and charges for both quotes.';
      return;
    }
    const gap = Math.abs(a - b);
    difference.textContent = gap < 0.005 ? 'The unit costs differ by less than 0.005.' :
      'Quote ' + (a < b ? 'A' : 'B') + ' costs ' + money.format(gap) + ' less per bracelet. Check both order totals before deciding.';
  });
})();
