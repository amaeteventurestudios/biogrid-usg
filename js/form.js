/**
 * BioGrid Networks — Pilot Inquiry Form
 * Handles: client-side validation, API submission, loading state
 */

(function () {
  'use strict';

  const form       = document.getElementById('inquiryForm');
  const submitBtn  = document.getElementById('submitBtn');
  const submitErr  = document.getElementById('formSubmitError');

  if (!form) return;

  /* -----------------------------------------------------------------------
     FIELD DEFINITIONS
  ----------------------------------------------------------------------- */
  const fields = [
    {
      id:        'fullName',
      name:      'full_name',
      errorId:   'fullNameError',
      required:  true,
      type:      'text',
      message:   'Full name is required.'
    },
    {
      id:        'organization',
      name:      'organization',
      errorId:   'organizationError',
      required:  true,
      type:      'text',
      message:   'Organization is required.'
    },
    {
      id:        'roleTitle',
      name:      'role_title',
      errorId:   'roleTitleError',
      required:  true,
      type:      'text',
      message:   'Role / Title is required.'
    },
    {
      id:        'workEmail',
      name:      'work_email',
      errorId:   'workEmailError',
      required:  true,
      type:      'email',
      message:   'A valid work email is required.'
    },
    {
      id:        'sector',
      name:      'sector',
      errorId:   'sectorError',
      required:  true,
      type:      'select',
      message:   'Please select a sector.'
    },
    {
      id:        'environmentDescription',
      name:      'environment_description',
      errorId:   'environmentDescriptionError',
      required:  true,
      type:      'textarea',
      message:   'Operational environment description is required.'
    }
  ];

  /* -----------------------------------------------------------------------
     VALIDATION HELPERS
  ----------------------------------------------------------------------- */
  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  }

  function validateField(field) {
    const el  = document.getElementById(field.id);
    const err = document.getElementById(field.errorId);
    if (!el) return true;

    const val = el.value.trim();
    let   ok  = true;

    if (field.required && val === '') {
      ok = false;
    } else if (field.type === 'email' && val !== '' && !isValidEmail(val)) {
      ok = false;
    }

    if (!ok) {
      el.classList.add('is-error');
      el.classList.remove('is-valid');
      if (err) {
        err.textContent = field.message;
        err.classList.add('visible');
      }
    } else {
      el.classList.remove('is-error');
      if (val !== '') el.classList.add('is-valid');
      if (err) err.classList.remove('visible');
    }

    return ok;
  }

  function validateAll() {
    let allOk = true;
    fields.forEach(function (f) {
      if (!validateField(f)) allOk = false;
    });
    return allOk;
  }

  /* -----------------------------------------------------------------------
     LIVE VALIDATION — clear errors on input
  ----------------------------------------------------------------------- */
  fields.forEach(function (field) {
    const el = document.getElementById(field.id);
    if (!el) return;

    const eventType = (field.type === 'select') ? 'change' : 'input';
    el.addEventListener(eventType, function () {
      validateField(field);
    });

    el.addEventListener('blur', function () {
      validateField(field);
    });
  });

  /* -----------------------------------------------------------------------
     COLLECT FORM DATA
  ----------------------------------------------------------------------- */
  function collectData() {
    const data = {
      submitted_at: new Date().toISOString()
    };

    fields.forEach(function (field) {
      const el = document.getElementById(field.id);
      if (el) data[field.name] = el.value.trim();
    });

    // Optional phone
    const phoneEl = document.getElementById('phone');
    if (phoneEl) data['phone'] = phoneEl.value.trim();

    return data;
  }

  /* -----------------------------------------------------------------------
     LOADING STATE
  ----------------------------------------------------------------------- */
  function setLoading(on) {
    if (on) {
      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;
    } else {
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;
    }
  }

  /* -----------------------------------------------------------------------
     SUBMIT HANDLER
  ----------------------------------------------------------------------- */
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    submitErr.textContent = '';

    if (!validateAll()) {
      // Scroll to first error
      const firstErr = form.querySelector('.is-error');
      if (firstErr) {
        const navH = document.getElementById('nav')
          ? document.getElementById('nav').offsetHeight
          : 64;
        const top = firstErr.getBoundingClientRect().top + window.pageYOffset - navH - 24;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
      return;
    }

    setLoading(true);

    try {
      const payload = collectData();

      const response = await fetch('https://formspree.io/f/xeelnkqj', {
        method:  'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept':        'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Server returned ' + response.status);
      }

      // Success — redirect to confirmation page
      window.location.href = 'inquiry-received.html';

    } catch (err) {
      console.error('Submission error:', err);
      submitErr.textContent =
        'There was a problem submitting your inquiry. Please try again or contact us directly.';
      setLoading(false);
    }
  });

})();
