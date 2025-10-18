// Validaciones reutilizables para formularios de login y registro

function setFieldError(field, message) {
  const errorEl = document.querySelector(`[data-error-for="${field.id}"]`);
  if (!errorEl) return;
  if (message) {
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
    field.setAttribute('aria-invalid', 'true');
    const describedbyId = `${field.id}-error`;
    if (!errorEl.id) errorEl.id = describedbyId;
    field.setAttribute('aria-describedby', errorEl.id);
    field.classList.add('border-red-500', 'focus:border-red-500', 'focus:ring-red-500');
  } else {
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
    field.classList.remove('border-red-500', 'focus:border-red-500', 'focus:ring-red-500');
  }
}

function isValidEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

function validateLoginForm(form) {
  let valid = true;
  const email = form.querySelector('#email');
  const password = form.querySelector('#password');

  if (!email.value.trim()) {
    setFieldError(email, 'El correo es obligatorio');
    valid = false;
  } else if (!isValidEmail(email.value.trim())) {
    setFieldError(email, 'Ingresa un correo válido');
    valid = false;
  } else {
    setFieldError(email, '');
  }

  if (!password.value.trim()) {
    setFieldError(password, 'La contraseña es obligatoria');
    valid = false;
  } else if (password.value.trim().length < 6) {
    setFieldError(password, 'Mínimo 6 caracteres');
    valid = false;
  } else {
    setFieldError(password, '');
  }

  return valid;
}

function validateRegisterForm(form) {
  let valid = true;
  const firstName = form.querySelector('#firstName');
  const lastName = form.querySelector('#lastName');
  const email = form.querySelector('#email');
  const documentId = form.querySelector('#documentId');
  const vehicleType = form.querySelector('#vehicleType');
  const plate = form.querySelector('#plate');
  const password = form.querySelector('#password');
  const confirmPassword = form.querySelector('#confirmPassword');
  const parkingName = form.querySelector('#parkingName');
  const terms = form.querySelector('#terms');

  if (!firstName.value.trim() || firstName.value.trim().length < 2) {
    setFieldError(firstName, 'Ingresa tu nombre (mínimo 2 caracteres)');
    valid = false;
  } else {
    setFieldError(firstName, '');
  }

  if (!lastName.value.trim() || lastName.value.trim().length < 2) {
    setFieldError(lastName, 'Ingresa tu apellido (mínimo 2 caracteres)');
    valid = false;
  } else {
    setFieldError(lastName, '');
  }

  if (!email.value.trim()) {
    setFieldError(email, 'El correo es obligatorio');
    valid = false;
  } else if (!isValidEmail(email.value.trim())) {
    setFieldError(email, 'Ingresa un correo válido');
    valid = false;
  } else {
    setFieldError(email, '');
  }

  // Cédula: 6 a 10 dígitos
  if (documentId) {
    const doc = documentId.value.trim();
    if (!doc) {
      setFieldError(documentId, 'La cédula es obligatoria');
      valid = false;
    } else if (!/^[0-9]{6,10}$/.test(doc)) {
      setFieldError(documentId, 'Ingresa una cédula válida (6-10 dígitos)');
      valid = false;
    } else {
      setFieldError(documentId, '');
    }
  }

  // Tipo de vehículo
  if (vehicleType) {
    if (!vehicleType.value) {
      setFieldError(vehicleType, 'Selecciona el tipo de vehículo');
      valid = false;
    } else {
      setFieldError(vehicleType, '');
    }
  }

  // Placa (Colombia): Carro ABC123, Moto ABC12D
  if (plate) {
    const vt = vehicleType ? vehicleType.value : '';
    const value = plate.value.trim().toUpperCase();
    if (!value) {
      setFieldError(plate, 'La placa es obligatoria');
      valid = false;
    } else {
      const carPattern = /^[A-Z]{3}[0-9]{3}$/;
      const motoPattern = /^[A-Z]{3}[0-9]{2}[A-Z]$/;
      const ok = vt === 'carro' ? carPattern.test(value) : vt === 'moto' ? motoPattern.test(value) : false;
      if (!ok) {
        setFieldError(plate, vt === 'carro' ? 'Formato esperado: ABC123' : vt === 'moto' ? 'Formato esperado: ABC12D' : 'Selecciona el tipo de vehículo');
        valid = false;
      } else {
        setFieldError(plate, '');
      }
    }
  }

  if (!password.value.trim() || password.value.trim().length < 6) {
    setFieldError(password, 'La contraseña debe tener al menos 6 caracteres');
    valid = false;
  } else {
    setFieldError(password, '');
  }

  if (confirmPassword.value.trim() !== password.value.trim()) {
    setFieldError(confirmPassword, 'Las contraseñas no coinciden');
    valid = false;
  } else if (!confirmPassword.value.trim()) {
    setFieldError(confirmPassword, 'Confirma tu contraseña');
    valid = false;
  } else {
    setFieldError(confirmPassword, '');
  }

  if (!parkingName.value.trim() || parkingName.value.trim().length < 3) {
    setFieldError(parkingName, 'Ingresa el nombre del parqueadero (mínimo 3 caracteres)');
    valid = false;
  } else {
    setFieldError(parkingName, '');
  }

  if (!terms.checked) {
    setFieldError(terms, 'Debes aceptar los términos');
    valid = false;
  } else {
    setFieldError(terms, '');
  }

  return valid;
}

// Exponer funciones en window si se requiere en otros scripts
window.validateLoginForm = validateLoginForm;
window.validateRegisterForm = validateRegisterForm;


