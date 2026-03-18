
function initPasswordGate(correctPassword) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal-content">
      <h2>Protected Project</h2>
      <p>Please enter the password to view this content.</p>
      <input type="password" placeholder="Password" id="pw-input">
      <button id="pw-submit">Unlock</button>
    </div>
  `;
  document.body.appendChild(overlay);
  
  const input = overlay.querySelector('#pw-input');
  const submit = overlay.querySelector('#pw-submit');
  
  const unlock = () => {
    if (input.value === correctPassword) {
      overlay.remove();
      document.body.classList.remove('is-locked');
    } else {
      input.value = '';
      input.style.borderColor = 'red';
    }
  };
  
  submit.addEventListener('click', unlock);
  input.addEventListener('keypress', (e) => { if (e.key === 'Enter') unlock(); });
}
