// js/data-fetch.js - Fetches and renders all dynamic content
document.addEventListener('DOMContentLoaded', function () {

  // ---------- 1. Stats (Home) ----------
  const statsContainer = document.getElementById('stats-container');
  if (statsContainer) {
    fetch('../data/stats.json')
      .then(res => res.json())
      .then(data => renderStats(statsContainer, data))
      .catch(err => console.error('Stats error:', err));
  }

  // ---------- 2. Events (Home preview & Events page) ----------
  const eventsContainer = document.getElementById('events-container');
  if (eventsContainer) {
    fetch('../data/events.json')
      .then(res => res.json())
      .then(data => {
        const isEventsPage = window.location.pathname.includes('events.html');
        if (isEventsPage) {
          renderEventsAll(eventsContainer, data);
        } else {
          renderEventsPreview(eventsContainer, data.slice(0, 2));
        }
      })
      .catch(err => console.error('Events error:', err));
  }

  // ---------- 3. Teachers (Faculty page) ----------
  const teachersContainer = document.getElementById('teachers-container');
  if (teachersContainer) {
    fetch('../data/teachers.json')
      .then(res => res.json())
      .then(data => renderTeachers(teachersContainer, data))
      .catch(err => console.error('Teachers error:', err));
  }

  // ---------- 4. Alumni (Alumni page) ----------
  const alumniContainer = document.getElementById('alumni-container');
  if (alumniContainer) {
    fetch('../data/alumni.json')
      .then(res => res.json())
      .then(data => renderAlumni(alumniContainer, data))
      .catch(err => console.error('Alumni error:', err));
  }

  // ---------- 5. FAQ Accordion (About page) ----------
  const faqContainer = document.getElementById('faq-container');
  if (faqContainer) {
    fetch('../data/faq.json')
      .then(res => res.json())
      .then(data => renderFAQ(faqContainer, data))
      .catch(err => console.error('FAQ error:', err));
  }

  /* ========== RENDERING FUNCTIONS ========== */

  function renderStats(container, data) {
    const stats = [
      { label: 'Students', value: data.students, icon: '👩‍🎓' },
      { label: 'Teachers', value: data.teachers, icon: '🧑‍🏫' },
      { label: 'Classrooms', value: data.classrooms, icon: '🏫' },
      { label: 'Clubs', value: data.clubs, icon: '🎭' }
    ];
    container.innerHTML = stats.map(stat => `
      <div class="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-center card-hover">
        <div class="text-4xl mb-3">${stat.icon}</div>
        <div class="text-3xl font-bold text-orange-600 dark:text-yellow-400">${stat.value}+</div>
        <div class="text-gray-500 dark:text-gray-400 mt-1">${stat.label}</div>
      </div>
    `).join('');
  }

  function renderEventsPreview(container, events) {
    container.innerHTML = events.map(event => `
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 card-hover">
        <p class="text-sm text-orange-600 dark:text-yellow-400 font-semibold">📅 ${event.date}</p>
        <h3 class="text-xl font-bold mt-2 mb-2 text-gray-900 dark:text-white">${event.title}</h3>
        <p class="text-gray-600 dark:text-gray-400 mb-2">📍 ${event.location}</p>
        <p class="text-gray-500 dark:text-gray-300 text-sm">${event.description}</p>
      </div>
    `).join('');
  }

  function renderEventsAll(container, events) {
    // Vertical timeline with orange accents
    container.innerHTML = events.map(event => `
      <div class="relative pl-8 border-l-2 border-orange-500 dark:border-yellow-400 ml-4">
        <div class="absolute -left-3 top-1 w-6 h-6 bg-orange-500 dark:bg-yellow-400 rounded-full border-2 border-white dark:border-gray-900"></div>
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow p-5 card-hover">
          <p class="text-sm text-orange-600 dark:text-yellow-400 font-semibold">📅 ${event.date}</p>
          <h3 class="text-xl font-bold mt-1 mb-1 text-gray-900 dark:text-white">${event.title}</h3>
          <p class="text-gray-600 dark:text-gray-400 mb-2">📍 ${event.location}</p>
          <p class="text-gray-500 dark:text-gray-300">${event.description}</p>
        </div>
      </div>
    `).join('');
  }

  function renderTeachers(container, teachers) {
    container.innerHTML = teachers.map(teacher => `
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 text-center card-hover flex flex-col items-center">
        <div class="text-5xl mb-4">${teacher.avatar}</div>
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white">${teacher.name}</h3>
        <p class="text-orange-600 dark:text-yellow-400 font-medium">${teacher.subject}</p>
        <p class="text-sm text-gray-500 dark:text-gray-400 mt-2">${teacher.experience} experience</p>
        <p class="text-sm text-gray-600 dark:text-gray-300 mt-2">${teacher.bio}</p>
      </div>
    `).join('');
  }

  function renderAlumni(container, alumni) {
    container.innerHTML = alumni.map(alumnus => `
      <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 card-hover text-center">
        <img src="${alumnus.image}" alt="${alumnus.name}" class="alumni-img">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">${alumnus.name}</h3>
        <p class="text-orange-600 dark:text-yellow-400 text-sm font-medium">Batch of ${alumnus.batch}</p>
        <p class="text-gray-500 dark:text-gray-400 text-sm mt-1">${alumnus.occupation}</p>
        <blockquote class="mt-4 italic text-gray-600 dark:text-gray-300 text-sm">“${alumnus.message}”</blockquote>
      </div>
    `).join('');
  }

  function renderFAQ(container, faqs) {
    container.innerHTML = faqs.map((faq, index) => `
      <div class="faq-item border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-800">
        <button class="faq-question w-full flex justify-between items-center px-6 py-4 text-left focus:outline-none hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors" data-index="${index}">
          <span class="font-medium text-gray-900 dark:text-white">${faq.question}</span>
          <span class="faq-icon text-xl text-orange-600 dark:text-yellow-400 transition-transform duration-200">+</span>
        </button>
        <div class="faq-answer px-6 pb-4 text-gray-600 dark:text-gray-300 hidden">
          ${faq.answer}
        </div>
      </div>
    `).join('');

    // Attach accordion events
    const questions = container.querySelectorAll('.faq-question');
    questions.forEach(btn => {
      btn.addEventListener('click', function () {
        const answer = this.nextElementSibling;
        const icon = this.querySelector('.faq-icon');
        // Close all other answers (true accordion)
        container.querySelectorAll('.faq-answer').forEach(ans => ans.classList.add('hidden'));
        container.querySelectorAll('.faq-icon').forEach(ic => ic.textContent = '+');
        // Open current if it was hidden
        if (answer.classList.contains('hidden')) {
          answer.classList.remove('hidden');
          icon.textContent = '−';
        }
      });
    });
  }

});