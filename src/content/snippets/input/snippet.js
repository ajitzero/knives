/*
 * Validation-state demo: the radio group at the end of the markup toggles
 * aria-invalid on every input in the examples. Default clears the attribute,
 * error sets it to true, and success sets it to false.
 */
const validationState = document.querySelector('input[name="validation-state"]:checked');

function applyValidationState(value) {
	for (const input of document.querySelectorAll('[role="group"] input, [role="search"] input')) {
		if (value === 'default') {
			input.removeAttribute('aria-invalid');
		} else {
			input.setAttribute('aria-invalid', value === 'error' ? 'true' : 'false');
		}
	}
}

if (validationState) applyValidationState(validationState.value);

for (const radio of document.querySelectorAll('input[name="validation-state"]')) {
	radio.addEventListener('change', () => {
		if (radio.checked) applyValidationState(radio.value);
	});
}

const roleState = document.querySelector('input[name="role-state"]:checked');

function applyRoleState(value) {
	for (const input of document.querySelectorAll('[role="group"], [role="search"]')) {
		console.log(value, input);
		input.setAttribute('role', value);
	}
}

if (roleState) applyRoleState(roleState.value);

for (const radio of document.querySelectorAll('input[name="role-state"]')) {
	radio.addEventListener('change', () => {
		if (radio.checked) applyRoleState(radio.value);
	});
}
