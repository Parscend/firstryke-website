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

// Contact form -> Google Apps Script web app (emails the submission to brandon@firstryke.com)
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycby3wzfaHqeoDjP79bOWZkIknqVYHaSmg1OA-qeIKgYfufwHdSjpAevrafO9s92G9IYv/exec';
  var status = document.getElementById('form-status');
  var submit = form.querySelector('.btn-submit');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // Honeypot: real visitors leave this empty
    if (form.querySelector('[name="botcheck"]').checked) return;

    submit.disabled = true;
    submit.textContent = 'Sending...';
    status.className = 'form-status';

    var params = new URLSearchParams();
    new FormData(form).forEach(function (v, k) { params.append(k, v); });

    // Apps Script web apps don't send CORS headers, so the reply is opaque (no-cors).
    // A resolved fetch means the request reached Google; a network failure rejects.
    fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: params })
      .then(function () {
        form.reset();
        status.textContent = 'Thanks \u2014 your message was sent. We will get back to you within one business day.';
        status.className = 'form-status show';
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
