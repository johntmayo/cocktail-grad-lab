// Cocktail Grad Lab - Core App Logic
// Handles state management, UI updates, theme, bar management

// Global state
const state = {
  currentLesson: 1,
  bar: {},
  completed: {},
  notes: {}
};

// Initialize app
function init() {
  loadState();
  initTheme();
  buildLessonList();
  buildBar();
  bindEvents();
  
  // Load first lesson if curriculum is available
  if (typeof loadLesson === 'function') {
    loadLesson(state.currentLesson);
  } else {
    showWelcome();
  }
}

// State persistence
function loadState() {
  try {
    const saved = localStorage.getItem('cocktail-lab-state');
    if (saved) {
      Object.assign(state, JSON.parse(saved));
    }
  } catch (e) {
    console.warn('Could not load saved state:', e);
  }
}

function saveState() {
  try {
    localStorage.setItem('cocktail-lab-state', JSON.stringify(state));
  } catch (e) {
    console.warn('Could not save state:', e);
  }
}

// Theme management
function initTheme() {
  const saved = localStorage.getItem('cocktail-lab-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const shouldBeDark = saved === 'dark' || (!saved && prefersDark);
  
  document.body.setAttribute('data-theme', shouldBeDark ? 'dark' : 'light');
  document.getElementById('themeToggle').checked = shouldBeDark;
}

function toggleTheme() {
  const isDark = document.getElementById('themeToggle').checked;
  document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');
  localStorage.setItem('cocktail-lab-theme', isDark ? 'dark' : 'light');
}

// Lesson list management
function buildLessonList() {
  const list = document.getElementById('lessonList');
  list.innerHTML = '';
  
  // Check if curriculum data is available
  if (typeof CURRICULUM === 'undefined' || !CURRICULUM.length) {
    list.innerHTML = '<li class="muted">Loading curriculum...</li>';
    return;
  }
  
  CURRICULUM.forEach(lesson => {
    const li = document.createElement('li');
    li.setAttribute('data-lesson', lesson.lesson);
    li.innerHTML = `
      <div>
        <strong>Lesson ${lesson.lesson}</strong>
        <div class="muted">${lesson.title.replace(/^[^:]+:\s*/, '')}</div>
      </div>
      <span class="status">• Ready</span>
    `;
    li.addEventListener('click', () => {
      if (typeof loadLesson === 'function') {
        loadLesson(lesson.lesson);
      }
    });
    list.appendChild(li);
  });
  
  updateLessonListUI();
}

function updateLessonListUI() {
  document.querySelectorAll('.lesson-list li').forEach((li, i) => {
    li.classList.toggle('active', i + 1 === state.currentLesson);
  });
}

// Bar management
function buildBar() {
  const list = document.getElementById('barList');
  list.innerHTML = '';
  
  // Check if bottle data is available
  if (typeof ALL_BOTTLES === 'undefined' || !ALL_BOTTLES.length) {
    list.innerHTML = '<div class="muted">Loading bottle list...</div>';
    return;
  }
  
  ALL_BOTTLES.forEach(bottle => {
    const div = document.createElement('div');
    div.className = 'bar-item';
    const id = `bar-${bottle.replace(/\s+/g, '-').toLowerCase()}`;
    div.innerHTML = `
      <input type="checkbox" id="${id}" ${state.bar[bottle] ? 'checked' : ''}>
      <label for="${id}">${bottle}</label>
    `;
    
    const checkbox = div.querySelector('input');
    checkbox.addEventListener('change', (e) => {
      state.bar[bottle] = e.target.checked;
      updateShopping();
      updateCocktailCards();
      saveState();
    });
    
    list.appendChild(div);
  });
  
  updateShopping();
}

function clearBar() {
  if (confirm('Reset your entire bar inventory?')) {
    state.bar = {};
    document.querySelectorAll('.bar-item input').forEach(cb => cb.checked = false);
    updateShopping();
    updateCocktailCards();
    saveState();
  }
}

// Shopping list management
function updateShopping() {
  const list = document.getElementById('shoppingList');
  
  // Check if curriculum is available
  if (typeof CURRICULUM === 'undefined' || !CURRICULUM.length) {
    list.innerHTML = '<p class="muted">Loading shopping list...</p>';
    return;
  }
  
  const currentLessonData = CURRICULUM.find(l => l.lesson === state.currentLesson);
  
  if (!currentLessonData) {
    list.innerHTML = '<p class="muted">Select a lesson to see shopping list</p>';
    return;
  }

  const needed = currentLessonData.bottlesToAdd.filter(bottle => !state.bar[bottle]);
  const upcoming = getUpcomingBottles();

  list.innerHTML = `
    <div class="shopping-section">
      <strong>Lesson ${state.currentLesson} Needs:</strong>
      <div class="shopping-current">
        ${needed.length ? needed.map(bottle => 
          `<span class="shopping-item">${bottle}</span>`
        ).join('') : '<span class="muted">You have everything!</span>'}
      </div>
    </div>
    
    ${upcoming.length ? `
    <div class="shopping-section">
      <strong>Coming Up:</strong>
      <div class="shopping-current">
        ${upcoming.map(bottle => 
          `<span class="shopping-item ${state.bar[bottle] ? 'owned' : ''}">${bottle}</span>`
        ).join('')}
      </div>
    </div>
    ` : ''}
  `;
}

function getUpcomingBottles() {
  if (typeof CURRICULUM === 'undefined') return [];
  
  const upcoming = [];
  CURRICULUM.forEach(lesson => {
    if (lesson.lesson > state.currentLesson && lesson.lesson <= state.currentLesson + 2) {
      lesson.bottlesToAdd.forEach(bottle => {
        if (!upcoming.includes(bottle)) {
          upcoming.push(bottle);
        }
      });
    }
  });
  return upcoming;
}

// UI update functions
function updateCurrentLesson(lessonNum) {
  state.currentLesson = lessonNum;
  updateLessonListUI();
  updateShopping();
  saveState();
}

function updateCocktailCards() {
  // Trigger refresh of current lesson if curriculum module is loaded
  if (typeof loadLesson === 'function') {
    loadLesson(state.currentLesson);
  }
}

// Completion tracking
function toggleCompleted(key) {
  state.completed[key] = !state.completed[key];
  saveState();
  // Refresh current lesson to update UI
  if (typeof loadLesson === 'function') {
    loadLesson(state.currentLesson);
  }
}

function saveTastingNotes(key, notes) {
  state.notes[key] = notes;
  saveState();
}

// Modal management
function openCocktailModal(lessonNum, cocktailName) {
  // This function will be overridden by curriculum module
  // but we provide a fallback
  alert(`Recipe for ${cocktailName} would open here`);
}

function closeCocktailModal() {
  const modal = document.getElementById('cocktail-modal');
  if (modal) {
    modal.classList.remove('show');
  }
}

// Welcome screen for when curriculum isn't loaded
function showWelcome() {
  const content = document.getElementById('content');
  content.innerHTML = `
    <h2>Welcome to Cocktail Grad Lab</h2>
    <p>This is a systematic 12-lesson cocktail education program. Each lesson you'll:</p>
    <ul>
      <li><strong>Learn the theory</strong> - Why cocktails work, historical context, technique</li>
      <li><strong>Add bottles strategically</strong> - Build your bar efficiently</li>
      <li><strong>Practice classics</strong> - Master fundamental cocktails</li>
      <li><strong>Develop your palate</strong> - Systematic tasting and evaluation</li>
    </ul>
    
    <p>The curriculum is loading. If you see this message, make sure all JavaScript files are properly linked.</p>
  `;
}

// Event binding
function bindEvents() {
  document.getElementById('themeToggle').addEventListener('change', toggleTheme);
  document.getElementById('startBtn').addEventListener('click', () => {
    if (typeof loadLesson === 'function') {
      loadLesson(1);
    } else {
      showWelcome();
    }
  });
  document.getElementById('clearBar').addEventListener('click', clearBar);
  
  // Close modal on background click
  const modal = document.getElementById('cocktail-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.id === 'cocktail-modal') {
        closeCocktailModal();
      }
    });
  }
}

// Make key functions globally available for modules
window.state = state;
window.saveState = saveState;
window.updateCurrentLesson = updateCurrentLesson;
window.updateShopping = updateShopping;
window.updateCocktailCards = updateCocktailCards;
window.buildLessonList = buildLessonList;
window.toggleCompleted = toggleCompleted;
window.saveTastingNotes = saveTastingNotes;
window.openCocktailModal = openCocktailModal;
window.closeCocktailModal = closeCocktailModal;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);