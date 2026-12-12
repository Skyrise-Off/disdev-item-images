// "Copy name" buttons on the item cards.
document.addEventListener('click', async (event) => {
  const button = event.target.closest('.item-copy');
  if (!button) return;
  const label = button.dataset.label || button.textContent;
  button.dataset.label = label;
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = button.dataset.done;
  } catch {
    button.textContent = button.dataset.copy;
  }
  setTimeout(() => { button.textContent = label; }, 1500);
});
