// Mobile menu
(function () {
  var btn = document.getElementById('fsr-hamburger');
  var drawer = document.getElementById('fsr-drawer');
  if (btn && drawer) {
    btn.addEventListener('click', function () {
      btn.classList.toggle('open');
      drawer.classList.toggle('open');
    });
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        btn.classList.remove('open');
        drawer.classList.remove('open');
      });
    });
  }
})();

// Contact form -> Web3Forms (emails submissions to the address tied to the access key)
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var status = document.getElementById('form-status');
  var submit = form.querySelector('.btn-submit');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // Honeypot: real visitors leave this empty
    if (form.querySelector('[name="botcheck"]').checked) return;

    submit.disabled = true;
    submit.textContent = 'Sending...';
    status.className = 'form-status';

    var data = new FormData(form);
    var first = (data.get('first_name') || '').trim();
    var last = (data.get('last_name') || '').trim();
    data.set('name', (first + ' ' + last).trim());
    data.set('subject', 'New website inquiry from ' + (data.get('name') || 'Firstryke site'));
    data.set('from_name', 'Firstryke Website');

    fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      .then(function (r) { return r.json(); })
      .then(function (json) {
        if (json.success) {
          form.reset();
          status.textContent = 'Thanks — your message was sent. We will get back to you within one business day.';
          status.className = 'form-status show';
        } else {
          throw new Error(json.message || 'Send failed');
        }
      })
      .catch(function () {
        status.textContent = 'Sorry, something went wrong. Please email sourcing@firstryke.com directly.';
        status.className = 'form-status show error';
      })
      .then(function () {
        submit.disabled = false;
        submit.textContent = 'Submit';
      });
  });
})();
