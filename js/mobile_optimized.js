// Mobile-Optimized JavaScript Updates
// Add these functions to app.js or create as separate mobile.js

// Mobile tab management
function createMobileTabs() {
  // Check if we're on mobile
  if (window.innerWidth > 900) return;
  
  // Create mobile tab navigation
  const layout = document.querySelector('.layout');
  
  // Create tabs container
  const tabsContainer = document.createElement('div');
  tabsContainer.className = 'mobile-tabs';
  tabsContainer.innerHTML = `
    <ul class="mobile-tab-list" id="mobileTabs">
      <!-- Tabs will be populated by buildMobileTabs -->
    </ul>
  `;
  
  // Insert tabs before content
  const content = document.getElementById('content');
  content.parentNode.insertBefore(tabsContainer, content);
  
  // Create mobile panels for My Bar and Shopping
  createMobilePanels();
  
  // Build the tabs
  buildMobileTabs();
}

function buildMobileTabs() {
  const tabList = document.getElementById('mobileTabs');
  if (!tabList) return;
  
  tabList.innerHTML = '';
  
  // Check if curriculum is available
  if (typeof CURRICULUM === 'undefined' || !CURRICULUM.length) {
    tabList.innerHTML = '<li class="mobile-tab">Loading...</li>';
    return;
  }
  
  CURRICULUM.forEach(lesson => {
    const tab = document.createElement('li');
    tab.className = 'mobile-tab';
    tab.setAttribute('data-lesson', lesson.lesson);
    tab.textContent = `Lesson ${lesson.lesson}`;
    
    // Add active class to current lesson
    if (window.state && window.state.currentLesson === lesson.lesson) {
      tab.classList.add('active');
    }
    
    // Add click handler
    tab.addEventListener('click', () => {
      if (typeof loadLesson === 'function') {
        loadLesson(lesson.lesson);
        updateMobileTabsUI(lesson.lesson);
      }
    });
    
    tabList.appendChild(tab);
  });
}

function updateMobileTabsUI(currentLesson) {
  const tabs = document.querySelectorAll('.mobile-tab');
  tabs.forEach((tab, i) => {
    tab.classList.toggle('active', i + 1 === currentLesson);
  });
  
  // Scroll active tab into view
  const activeTab = document.querySelector('.mobile-tab.active');
  if (activeTab) {
    activeTab.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center'
    });
  }
}

function createMobilePanels() {
  const content = document.getElementById('content');
  
  // Create collapsible panels for My Bar and Shopping
  const panelsHTML = `
    <button class="mobile-panel-toggle collapsed" onclick="toggleMobilePanel('myBar')">
      My Bar
    </button>
    <div id="myBar" class="mobile-panel-content">
      <div id="mobileBarList" class="bar-list"></div>
      <button id="mobilelearBar" class="btn small danger" style="margin-top: 16px;">Reset Bar</button>
    </div>
    
    <button class="mobile-panel-toggle collapsed" onclick="toggleMobilePanel('shopping')">
      Shopping List
    </button>
    <div id="shopping" class="mobile-panel-content">
      <div id="mobileShoppingList"></div>
    </div>
  `;
  
  // Insert panels after content
  content.insertAdjacentHTML('afterend', panelsHTML);
  
  // Initialize mobile bar and shopping
  initMobileBar();
  initMobileShopping();
}

function toggleMobilePanel(panelId) {
  const toggle = document.querySelector(`[onclick="toggleMobilePanel('${panelId}')"]`);
  const content = document.getElementById(panelId);
  
  if (content.classList.contains('expanded')) {
    content.classList.remove('expanded');
    toggle.classList.add('collapsed');
  } else {
    content.classList.add('expanded');
    toggle.classList.remove('collapsed');
  }
}

function initMobileBar() {
  const mobileBarList = document.getElementById('mobileBarList');
  if (!mobileBarList) return;
  
  // Duplicate the bar functionality for mobile
  if (typeof ALL_BOTTLES === 'undefined' || !ALL_BOTTLES.length) {
    mobileBarList.innerHTML = '<div class="muted">Loading bottle list...</div>';
    return;
  }
  
  mobileBarList.innerHTML = '';
  
  ALL_BOTTLES.forEach(bottle => {
    const div = document.createElement('div');
    div.className = 'bar-item';
    const id = `mobile-bar-${bottle.replace(/\s+/g, '-').toLowerCase()}`;
    div.innerHTML = `
      <input type="checkbox" id="${id}" ${window.state && window.state.bar[bottle] ? 'checked' : ''}>
      <label for="${id}">${bottle}</label>
    `;
    
    const checkbox = div.querySelector('input');
    checkbox.addEventListener('change', (e) => {
      // Update main state
      if (window.state) {
        window.state.bar[bottle] = e.target.checked;
      }
      
      // Sync with desktop bar
      const desktopCheckbox = document.querySelector(`#bar-${bottle.replace(/\s+/g, '-').toLowerCase()}`);
      if (desktopCheckbox) {
        desktopCheckbox.checked = e.target.checked;
      }
      
      // Update shopping and save state
      if (window.updateShopping) window.updateShopping();
      updateMobileShopping();
      if (window.updateCocktailCards) window.updateCocktailCards();
      if (window.saveState) window.saveState();
    });
    
    mobileBarList.appendChild(div);
  });
  
  // Mobile clear bar button
  document.getElementById('mobilelearBar').addEventListener('click', () => {
    if (confirm('Reset your entire bar inventory?')) {
      if (window.state) {
        window.state.bar = {};
      }
      // Update all checkboxes
      document.querySelectorAll('.bar-item input').forEach(cb => cb.checked = false);
      if (window.updateShopping) window.updateShopping();
      updateMobileShopping();
      if (window.updateCocktailCards) window.updateCocktailCards();
      if (window.saveState) window.saveState();
    }
  });
}

function initMobileShopping() {
  updateMobileShopping();
}

function updateMobileShopping() {
  const list = document.getElementById('mobileShoppingList');
  if (!list) return;
  
  // Check if curriculum is available
  if (typeof CURRICULUM === 'undefined' || !CURRICULUM.length) {
    list.innerHTML = '<p class="muted">Loading shopping list...</p>';
    return;
  }
  
  const currentLesson = window.state ? window.state.currentLesson : 1;
  const currentLessonData = CURRICULUM.find(l => l.lesson === currentLesson);
  
  if (!currentLessonData) {
    list.innerHTML = '<p class="muted">Select a lesson to see shopping list</p>';
    return;
  }

  const needed = currentLessonData.bottlesToAdd.filter(bottle => 
    !(window.state && window.state.bar[bottle])
  );
  
  const upcoming = [];
  CURRICULUM.forEach(lesson => {
    if (lesson.lesson > currentLesson && lesson.lesson <= currentLesson + 2) {
      lesson.bottlesToAdd.forEach(bottle => {
        if (!upcoming.includes(bottle)) {
          upcoming.push(bottle);
        }
      });
    }
  });

  list.innerHTML = `
    <div class="shopping-section">
      <strong>Lesson ${currentLesson} Needs:</strong>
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
          `<span class="shopping-item ${window.state && window.state.bar[bottle] ? 'owned' : ''}">${bottle}</span>`
        ).join('')}
      </div>
    </div>
    ` : ''}
  `;
}

// Enhanced responsive handling
function handleResize() {
  if (window.innerWidth <= 900) {
    // Switch to mobile layout
    if (!document.querySelector('.mobile-tabs')) {
      createMobileTabs();
    }
  } else {
    // Switch to desktop layout - remove mobile elements
    const mobileTabs = document.querySelector('.mobile-tabs');
    const mobilePanels = document.querySelectorAll('.mobile-panel-toggle, .mobile-panel-content');
    
    if (mobileTabs) {
      mobileTabs.remove();
    }
    mobilePanels.forEach(panel => panel.remove());
  }
}

// Update the curriculum module integration
function enhanceCurriculumForMobile() {
  // Override the lesson loading to update mobile tabs
  const originalLoadLesson = window.loadLesson;
  
  window.loadLesson = function(lessonNum) {
    // Call original function
    if (originalLoadLesson) {
      originalLoadLesson(lessonNum);
    }
    
    // Update mobile tabs if they exist
    if (window.innerWidth <= 900) {
      updateMobileTabsUI(lessonNum);
      updateMobileShopping();
    }
  };
}

// Make functions globally available
window.toggleMobilePanel = toggleMobilePanel;
window.createMobileTabs = createMobileTabs;
window.buildMobileTabs = buildMobileTabs;
window.updateMobileTabsUI = updateMobileTabsUI;
window.updateMobileShopping = updateMobileShopping;

// Initialize mobile features
document.addEventListener('DOMContentLoaded', function() {
  // Set up responsive handling
  handleResize();
  window.addEventListener('resize', handleResize);
  
  // Enhance curriculum integration
  setTimeout(enhanceCurriculumForMobile, 100);
});