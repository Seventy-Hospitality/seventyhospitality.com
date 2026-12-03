// Send the form without leaving the page.
(function () {
  var form = document.querySelector('[data-contact-form]');
  if (!form || !window.fetch) return;   // without this script the form still posts normally
  var panel = document.querySelector('[data-contact-sent]');
  var error = form.querySelector('[data-contact-error]');
  var button = form.querySelector('[type="submit"]');
  var message = form.elements.Message;

  // Each topic has its own prompt in the message box.
  function prompt() {
    var topic = form.querySelector('[name="Topic"]:checked');
    if (topic) message.placeholder = topic.dataset.hint;
  }
  form.addEventListener('change', prompt);
  prompt();

  function busy(on) {
    button.disabled = on;
    button.textContent = on ? 'Sending…' : 'Send message';
  }

  // FormSubmit emails the fields to the address in the form's action. Its "ajax" URL replies with JSON.
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (button.disabled) return;
    var data = {};
    new FormData(form).forEach(function (value, key) { data[key] = value.trim(); });
    if (!data.Name || !data.Message) {   // spaces alone pass the browser's own "required" check
      var empty = data.Name ? message : form.elements.Name;
      empty.value = '';
      form.reportValidity();
      return;
    }
    data._subject = 'Website: ' + data.Topic + ' message from ' + data.Name;
    error.hidden = true;
    busy(true);

    // FormSubmit can be very slow to answer; give up after 20 seconds so the button never hangs.
    var timeout = window.AbortController ? new AbortController() : null;
    var timer = timeout && setTimeout(function () { timeout.abort(); }, 20000);

    fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST',
      signal: timeout ? timeout.signal : undefined,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    }).then(function (res) {
      return res.json().then(function (reply) {
        // It can answer "200 OK" and still report a failure in the body.
        if (!res.ok || String(reply.success) !== 'true') throw new Error(reply.message || 'Not sent');
      });
    }).then(function () {
      form.reset();
      prompt();
      form.hidden = true;
      panel.hidden = false;
      panel.querySelector('h2').focus();
    }).catch(function (err) {
      console.error('Contact form:', err.message);
      error.hidden = false;   // what they typed stays in the form
    }).then(function () { clearTimeout(timer); busy(false); });
  });

  panel.querySelector('button').addEventListener('click', function () {
    panel.hidden = true;
    form.hidden = false;
    form.elements.Name.focus();
  });
})();

// Date and time in New York.
(function () {
  var place = document.querySelector('[data-nyc]');
  if (!place) return;
  function show() {
    try {
      var now = new Date(), zone = 'America/New_York';
      place.textContent = 'New York City · ' +
        now.toLocaleDateString('en-US', { timeZone: zone, weekday: 'short', month: 'short', day: 'numeric' }) + ' · ' +
        now.toLocaleTimeString('en-US', { timeZone: zone, hour: 'numeric', minute: '2-digit' });
    } catch (e) { /* keeps the plain "New York City" */ }
  }
  show();
  setInterval(show, 30000);
})();
