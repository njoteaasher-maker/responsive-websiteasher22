// ===== Mobile nav =====
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');

if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in-view'));
}

// ===== Academic planner =====
const plannerForm = document.getElementById('plannerForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const taskEmpty = document.getElementById('taskEmpty');
const statTotal = document.getElementById('statTotal');
const statDone = document.getElementById('statDone');
const statPending = document.getElementById('statPending');

function updateStats() {
  const items = taskList.querySelectorAll('li');
  const done = taskList.querySelectorAll('.task-checkbox:checked').length;
  const total = items.length;

  statTotal.textContent = String(total);
  statDone.textContent = String(done);
  statPending.textContent = String(total - done);
  taskEmpty.classList.toggle('hidden', total > 0);
}

function createTask(text) {
  const li = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'task-checkbox';
  checkbox.setAttribute('aria-label', `Mark "${text}" complete`);

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  checkbox.addEventListener('change', () => {
    span.classList.toggle('completed', checkbox.checked);
    updateStats();
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'task-delete';
  deleteBtn.setAttribute('aria-label', `Delete "${text}"`);
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => {
    li.remove();
    updateStats();
  });

  li.append(checkbox, span, deleteBtn);
  return li;
}

if (plannerForm) {
  plannerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = taskInput.value.trim();
    if (!value) {
      taskInput.focus();
      return;
    }
    taskList.appendChild(createTask(value));
    taskInput.value = '';
    taskInput.focus();
    updateStats();
  });

  updateStats();
}

// ===== Contact form =====
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    formStatus.textContent = "Thanks for reaching out. This form is a front-end demo, so no message was actually sent.";
    contactForm.reset();
  });
}
