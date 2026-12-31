/*
 * Validation-state demo: the radio group at the end of the markup toggles
 * aria-invalid on every select in the examples. Default clears the attribute,
 * error sets it to true, and success sets it to false.
 */
const validationState = document.querySelector('input[name="select-validation-state"]:checked');

function applyValidationState(value) {
	for (const select of document.querySelectorAll('[data-select-demo] select')) {
		if (value === 'default') {
			select.removeAttribute('aria-invalid');
		} else {
			select.setAttribute('aria-invalid', value === 'error' ? 'true' : 'false');
		}
	}
}

if (validationState) applyValidationState(validationState.value);

for (const radio of document.querySelectorAll('input[name="select-validation-state"]')) {
	radio.addEventListener('change', () => {
		if (radio.checked) applyValidationState(radio.value);
	});
}
