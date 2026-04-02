const alertMessage = 'All form fields must be filled in';
const form = document.querySelector('form.login-form');
const inputs = Array.from(form.querySelectorAll('input'));

function validate(values) {
  return values.every(element => element.value);
}

function convertToKeyValue(values) {
  return values.reduce((memo, item) => {
    memo[item.name] = item.value;
    return memo;
  }, {});
}

function clearInput(input) {
  input.value = '';
}

function clearFormInputs(inputs) {
  inputs.forEach(clearInput);
}

form.addEventListener('submit', event => {
  event.preventDefault();

  const values = inputs.map(input => ({
    name: input.getAttribute('name'),
    value: input.value?.trim(),
  }));

  if (!validate(values)) {
    alert(alertMessage);
    return;
  }

  const valueObject = convertToKeyValue(values);

  console.log(valueObject);

  clearFormInputs(inputs);
});
