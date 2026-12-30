const storageKey = 'feedback-form-state';
const form = document.querySelector('.feedback-form');
const { email, message } = form.elements;

restoreForm();

form.addEventListener('input', onInput);
form.addEventListener('submit', onSubmit);

function restoreForm() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    email.value = typeof saved?.email === 'string' ? saved.email : '';
    message.value = typeof saved?.message === 'string' ? saved.message : '';
  } catch {
    localStorage.removeItem(storageKey);
  }
}

function readForm() {
  return {
    email: email.value.trim(),
    message: message.value.trim(),
  };
}

function onInput() {
  localStorage.setItem(storageKey, JSON.stringify(readForm()));
}

function onSubmit(event) {
  event.preventDefault();
  const data = readForm();

  if (!data.email || !data.message) {
    alert('Please fill in both fields.');
    return;
  }

  console.log(data);
  localStorage.removeItem(storageKey);
  form.reset();
}
