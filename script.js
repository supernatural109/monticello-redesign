// Team Orange — prototype navigation behavior.
document.addEventListener('DOMContentLoaded', () => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');

  if (!button || !nav) return;

  function closeMenu() {
    nav.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
  }

  button.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      button.focus();
    }
  });
});

// Accessible interactive calendar for the meeting-agenda task.
// The example entry is intentionally fictional and clearly labeled.
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('#meeting-calendar');
  if (!grid) return;
  const title = document.querySelector('#calendar-month');
  const chosen = document.querySelector('#selected-date');
  const result = document.querySelector('#meeting-result');
  let year = 2026;
  let month = 11; // December, zero indexed
  let selected = 9;
  const sampleDate = { year: 2026, month: 11, day: 9 };
  const hasSample = (d) => year === sampleDate.year && month === sampleDate.month && d === sampleDate.day;
  const dateString = (day) => new Date(year, month, day).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  function renderDetails() {
    chosen.textContent = dateString(selected);
    if (hasSample(selected)) {
      result.innerHTML = '<p class="eyebrow">Illustrative entry · not official</p><h4>Example City Council meeting</h4><p>This fictional meeting demonstrates how agenda details appear when a calendar date is selected. The date and meeting are not official.</p><a href="https://cityofmonticello.us/all-meeting-agendas" target="_blank" rel="noopener noreferrer" class="text-link">Check official agendas ↗</a>';
    } else {
      result.innerHTML = '<h4>No example meeting for this date</h4><p>This demo calendar does not contain live City meeting data. Use the official agendas link below for verified meetings and records.</p><a href="https://cityofmonticello.us/all-meeting-agendas" target="_blank" rel="noopener noreferrer" class="text-link">Check official agendas ↗</a>';
    }
  }
  function render() {
    title.textContent = new Date(year, month, 1).toLocaleDateString('en-US',{ month:'long',year:'numeric' });
    grid.innerHTML = '';
    for (let i=0;i<new Date(year,month,1).getDay();i++) {
      const gap=document.createElement('span');gap.className='calendar-empty';grid.append(gap);
    }
    const days=new Date(year,month+1,0).getDate();
    for (let d=1;d<=days;d++) {
      const button=document.createElement('button');button.type='button';
      button.className='calendar-day'+(hasSample(d)?' has-meeting':'');
      button.textContent=d;button.setAttribute('aria-label',dateString(d)+(hasSample(d)?', illustrative example meeting':''));
      button.setAttribute('aria-pressed',String(d===selected));
      button.addEventListener('click',()=>{selected=d;render();});grid.append(button);
    }
    renderDetails();
  }
  function changeMonth(delta) {const date=new Date(year,month+delta,1);year=date.getFullYear();month=date.getMonth();selected=1;render();}
  document.querySelector('#prev-month').addEventListener('click',()=>changeMonth(-1));
  document.querySelector('#next-month').addEventListener('click',()=>changeMonth(1));
  render();
});
