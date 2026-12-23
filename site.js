// Pivot demo: menu, invoice walkthrough and form placeholders. Nothing here sends or stores data.
{
  document.documentElement.classList.add('js');

  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? 'Close' : 'Menu';
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  // Home: each step changes the stamp and the closing lines of the sample invoice.
  const states = {
    sent:  { stamp: 'Sent',    paid: '₦80,000',  label: 'Balance due 16 March', due: '₦120,000' },
    late:  { stamp: 'Overdue', paid: '₦80,000',  label: 'Balance, 2 days late', due: '₦120,000' },
    part:  { stamp: 'Part paid', paid: '₦150,000', label: 'Balance left',       due: '₦50,000' },
    paid:  { stamp: 'Paid',    paid: '₦200,000', label: 'Balance left',         due: '₦0' }
  };
  const steps = document.querySelectorAll('.steps button');
  const stamp = document.querySelector('.stamp');
  steps.forEach(b => b.addEventListener('click', () => {
    const s = states[b.dataset.step];
    steps.forEach(x => x.setAttribute('aria-pressed', x === b));
    stamp.textContent = s.stamp;
    stamp.dataset.s = b.dataset.step;
    document.getElementById('inv-paid').textContent = s.paid;
    document.getElementById('inv-label').textContent = s.label;
    document.getElementById('inv-due').textContent = s.due;
    stamp.classList.add('hit');
    setTimeout(() => stamp.classList.remove('hit'), 60);
  }));

  // Forms are UI only. Replace this handler when a real form service is connected.
  document.querySelectorAll('form[data-demo]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    f.reset();
    f.querySelector('.done').textContent = 'The form works, but this is a demo. Nothing was sent or saved.';
  }));

  document.querySelectorAll('[data-whatsapp]').forEach(b => b.addEventListener('click', () => {
    b.parentElement.querySelector('.done').textContent = 'This is a placeholder. A real site would open a WhatsApp chat with the business here.';
  }));
}
