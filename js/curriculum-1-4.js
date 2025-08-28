// Cocktail Grad Lab - Curriculum: Lessons 1-4 (Unit 1: Foundations)
// This module provides lesson content and integrates with the core app

// Curriculum data for Unit 1
const CURRICULUM = [
  {
    lesson: 1,
    title: "The Foundation: Balance & The Daiquiri",
    unit: "Unit 1: Foundations",
    goal: "Master the fundamental 2:1:1 ratio and understand how balance works in cocktails",
    bottlesToAdd: ["White Rum", "Simple Syrup"],
    lessonContent: {
      title: "Understanding Balance: The Soul of Cocktails",
      content: `The Daiquiri is cocktail perfection in its simplest form—just three ingredients that teach you everything about balance. Created in Cuba around 1900 and named after a beach near Santiago, it's the foundation of all sour cocktails.

**The Golden Ratio: 2:1:1**
- 2 parts spirit (strength & character)
- 1 part citrus (acidity & brightness) 
- 1 part sweetener (balance & body)

This isn't just a recipe—it's a template that works across hundreds of cocktails. The Daiquiri teaches you to taste the interplay between these elements and adjust them. Too tart? Add sweetener. Too sweet? More lime. Too weak? More rum.

**Why It Matters:**
Every great bartender can make a perfect Daiquiri because it requires understanding your ingredients. Cuban bartenders say "A bartender who can't make a proper Daiquiri shouldn't be behind the bar." The drink's simplicity means nowhere to hide—it's pure technique and balance.`,
      keyPoints: [
        "The 2:1:1 ratio is your north star for sour cocktails",
        "Taste and adjust—every lime is different",
        "Quality ingredients matter more in simple drinks", 
        "Fresh lime juice expires in hours, not days"
      ]
    },
    cocktails: [
      { 
        name: "Daiquiri", 
        family: "Sour (Shaken)", 
        glass: "Coupe", 
        method: "Shake hard with ice, fine strain.", 
        garnish: "Optional lime wheel", 
        ingredients: ["2 oz white rum","1 oz fresh lime juice","0.75 oz simple syrup (1:1)"], 
        story: "The Daiquiri was supposedly created by American mining engineer Jennings Cox in 1900 when he ran out of gin and mixed rum with lime and sugar instead. Hemingway famously loved them at El Floridita in Havana.",
        technique: "The key is aggressive shaking—you want maximum dilution and chill. Shake until the shaker is almost too cold to hold.",
        notes: "Adjust syrup 0.5–0.75 depending on rum & lime acidity."
      }
    ]
  },
  {
    lesson: 2,
    title: "Stirred vs Shaken: The Whiskey Sour & Highball",
    unit: "Unit 1: Foundations",
    goal: "Learn when to shake vs stir, and understand dilution control",
    bottlesToAdd: ["Rye Whiskey", "Angostura Bitters"],
    lessonContent: {
      title: "The Great Divide: Stirred vs Shaken",
      content: `This lesson covers cocktail making's most fundamental decision: to shake or to stir? It's not arbitrary—each technique serves a specific purpose and creates different textures, temperatures, and dilution levels.

**When to Shake:**
- Contains citrus, cream, or egg
- Want maximum dilution and aeration
- Integrating disparate ingredients

**When to Stir:**
- All spirits/liqueurs (no citrus)
- Preserving clarity and texture
- Gentle integration without aeration

The Whiskey Sour perfectly demonstrates shaking technique—the citrus needs to be fully integrated, and if you add egg white, you need that foam. Meanwhile, a simple Highball shows how spirits and mixers can be gently combined.

**The Egg White Revolution:**
Adding egg white to a Whiskey Sour isn't traditional (that's a 1990s innovation), but it demonstrates the "dry shake" technique—shake without ice first to emulsify the egg, then shake with ice to chill and dilute.`,
      keyPoints: [
        "Shake anything with citrus, cream, or egg",
        "Stir spirit-only cocktails to maintain clarity",
        "Dry shake egg cocktails first, then wet shake",
        "Highballs are about refreshment, not complexity"
      ]
    },
    cocktails: [
      { 
        name: "Whiskey Sour", 
        family: "Sour (Shaken)", 
        glass: "Rocks", 
        method: "Shake hard with ice. For egg version: dry shake first, then wet shake.", 
        garnish: "Lemon wheel + cherry, or Angostura dots if using egg", 
        ingredients: ["2 oz rye whiskey","0.75 oz fresh lemon juice","0.75 oz simple syrup","0.5 oz egg white (optional)"], 
        story: "First recorded in 1870s bartending guides, the Whiskey Sour is American tavern culture in a glass. The egg white version became popular in the 1990s cocktail revival.",
        technique: "If using egg white, dry shake (no ice) for 10 seconds first, then add ice and shake again. This creates better foam.",
        notes: "The egg white creates silky foam but isn't traditional—try both versions."
      },
      { 
        name: "Whiskey Highball", 
        family: "Built/Highball", 
        glass: "Highball", 
        method: "Build over ice, stir gently once.", 
        garnish: "Lemon twist (optional)", 
        ingredients: ["2 oz rye whiskey","4-5 oz soda water","Ice"], 
        story: "The Highball emerged in the 1890s when soda siphons became common. In Japan, it's elevated to an art form with precise ratios and technique.",
        technique: "Build in glass to preserve carbonation. One gentle stir to integrate, no more.",
        notes: "Use good soda water—it's half the drink. Japanese bartenders treat this as seriously as a Manhattan."
      }
    ]
  },
  {
    lesson: 3,
    title: "The Negroni: Perfect Bitter Balance",
    unit: "Unit 1: Foundations",
    goal: "Understand bitter aperitifs and the equal-parts template",
    bottlesToAdd: ["Gin", "Campari", "Sweet Vermouth"],
    lessonContent: {
      title: "The Negroni: Italy's Gift to the World",
      content: `The Negroni is the perfect bitter cocktail—equal parts gin, Campari, and sweet vermouth. Born in Florence in 1919 when Count Camillo Negroni asked bartender Fosco Scarselli to strengthen his Americano by replacing the soda water with gin.

**Why Equal Parts Works:**
Unlike most cocktails where the spirit dominates, the Negroni is a conversation between three equal voices. The gin provides botanical complexity, Campari brings bitter orange and herbs, and sweet vermouth adds wine-based richness and balancing sugar.

**The Bitter Revolution:**
Campari contains quinine and gentian root—the same bittering agents that make medicine taste terrible but make aperitifs irresistible. Bitterness stimulates digestion and appetite, which is why Italians drink Negronis before dinner.

**Variations Are the Point:**
The Negroni template (equal parts spirit + bitter + sweet) spawns endless variations: Boulevardier (whiskey instead of gin), Sbagliato (Prosecco instead of gin), or any combination that maintains the balance.`,
      keyPoints: [
        "Equal parts doesn't mean equal strength—taste and adjust",
        "Campari is the star—don't let gin overpower it", 
        "Build in glass or stir—both are traditional",
        "The orange peel oils are crucial—express them properly"
      ]
    },
    cocktails: [
      { 
        name: "Negroni", 
        family: "Stirred/Aperitif", 
        glass: "Rocks", 
        method: "Stir with ice and strain over fresh ice, or build in glass.", 
        garnish: "Orange peel (express oils over drink)", 
        ingredients: ["1 oz gin","1 oz Campari","1 oz sweet vermouth"], 
        story: "Count Negroni's modification of the Americano in 1919 Florence created one of the world's perfect cocktails. It's now an international obsession.",
        technique: "When expressing the orange peel, hold it skin-side down over the drink and give it a firm pinch to release the oils. You should see the spray.",
        notes: "Equal parts is the starting point—adjust to your taste. Some prefer 1.5 oz gin."
      }
    ]
  },
  {
    lesson: 4,
    title: "The Manhattan: Spirit-Forward Elegance", 
    unit: "Unit 1: Foundations",
    goal: "Master stirred cocktails and understand vermouth as a modifier",
    bottlesToAdd: ["Dry Vermouth", "Maraschino Cherries"],
    lessonContent: {
      title: "The Manhattan: America's Greatest Cocktail",
      content: `If the Negroni is perfect balance, the Manhattan is perfect hierarchy—the whiskey leads, but the sweet vermouth and bitters create complexity and depth. Allegedly created in 1874 at Manhattan Club for a banquet hosted by Winston Churchill's mother.

**The Spirit-Forward Philosophy:**
Unlike sours or equal-parts drinks, the Manhattan is about showcasing the base spirit while adding complementary flavors. The 2:1 ratio (whiskey to vermouth) ensures the whiskey remains the star while the vermouth adds wine-like complexity.

**Why Stirring Matters:**
The Manhattan contains no citrus, cream, or disparate ingredients that need aggressive integration. Stirring provides precise control over dilution and temperature while maintaining the drink's silky, spirit-forward character. Shaking would over-dilute and create unwanted aeration.

**Vermouth: The Misunderstood Modifier:**
Sweet vermouth isn't just "red wine"—it's fortified wine infused with dozens of herbs and spices. It adds weight, complexity, and balancing sweetness. Always refrigerate vermouth; it's wine and will oxidize.`,
      keyPoints: [
        "Stir spirit-forward cocktails—never shake a Manhattan",
        "The whiskey leads, vermouth supports",
        "Vermouth is wine—keep it cold and use within months",
        "The cherry is garnish, not ingredient"
      ]
    },
    cocktails: [
      { 
        name: "Manhattan", 
        family: "Stirred/Spirit-Forward", 
        glass: "Coupe or Nick & Nora", 
        method: "Stir with ice for 30 seconds, strain.", 
        garnish: "Luxardo cherry or lemon twist", 
        ingredients: ["2 oz rye whiskey","1 oz sweet vermouth","2 dashes Angostura bitters"], 
        story: "Legend says it was created for a banquet at Manhattan Club in 1874. Whether true or not, it became the template for all spirit-forward cocktails.",
        technique: "Stir in one direction for 30 seconds. You want about 25% dilution—the drink should feel silky, not watery.",
        notes: "Rye gives spice; bourbon gives sweetness. Both work, but rye is traditional."
      },
      { 
        name: "Martini", 
        family: "Stirred/Spirit-Forward", 
        glass: "Coupe or Martini", 
        method: "Stir with ice, strain.", 
        garnish: "Lemon twist or olive", 
        ingredients: ["2.5 oz gin","0.5 oz dry vermouth","1 dash orange bitters (optional)"], 
        story: "Evolved from the Martinez in the 1880s. By the 1950s, it became a symbol of sophistication—and the driest cocktail in America.",
        technique: "Some say 'look at the vermouth bottle while pouring gin'—ignore this. Even a dry Martini needs some vermouth for balance.",
        notes: "Wet (more vermouth) vs dry (less vermouth) is personal preference. Start wet and work toward dry."
      }
    ]
  }
];

// All bottles needed for the curriculum
const ALL_BOTTLES = [
  "White Rum", "Simple Syrup", "Rye Whiskey", "Angostura Bitters",
  "Gin", "Campari", "Sweet Vermouth", "Dry Vermouth", "Maraschino Cherries"
];

// Utility functions
function checkCanMake(ingredients) {
  const requiredBottles = [];
  
  ingredients.forEach(ingredient => {
    const lower = ingredient.toLowerCase();
    if (lower.includes('white rum')) requiredBottles.push('White Rum');
    if (lower.includes('simple syrup')) requiredBottles.push('Simple Syrup');
    if (lower.includes('rye whiskey')) requiredBottles.push('Rye Whiskey');
    if (lower.includes('angostura')) requiredBottles.push('Angostura Bitters');
    if (lower.includes('campari')) requiredBottles.push('Campari');
    if (lower.includes('sweet vermouth')) requiredBottles.push('Sweet Vermouth');
    if (lower.includes('dry vermouth')) requiredBottles.push('Dry Vermouth');
    if (lower.includes('gin') && !lower.includes('ginger')) requiredBottles.push('Gin');
  });

  // Check against current bar state
  return requiredBottles.every(bottle => window.state && window.state.bar[bottle]);
}

function formatLessonContent(content) {
  return content
    .replace(/\n\n/g, '</p><p>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^/, '<p>')
    .replace(/$/, '</p>');
}

// Main lesson loading function
function loadLesson(lessonNum) {
  const lessonData = CURRICULUM.find(l => l.lesson === lessonNum);
  
  if (!lessonData) {
    document.getElementById('content').innerHTML = `
      <h2>Lesson ${lessonNum} Not Available</h2>
      <p>This lesson hasn't been created yet. Check back soon!</p>
    `;
    return;
  }

  // Update app state
  if (window.updateCurrentLesson) {
    window.updateCurrentLesson(lessonNum);
  }

  const content = document.getElementById('content');
  content.innerHTML = `
    <div class="lesson-header">
      <h2>Lesson ${lessonData.lesson}: ${lessonData.title}</h2>
      <p class="unit-badge">${lessonData.unit}</p>
      <p class="goal"><strong>Goal:</strong> ${lessonData.goal}</p>
      ${lessonData.bottlesToAdd.length ? `
        <div class="bottles-needed">
          <strong>Add to your bar:</strong> ${lessonData.bottlesToAdd.join(', ')}
        </div>
      ` : ''}
    </div>

    <div class="lesson-section">
      <h3>${lessonData.lessonContent.title}</h3>
      <div class="lesson-content">${formatLessonContent(lessonData.lessonContent.content)}</div>
      
      <div class="key-points">
        <h4>Key Points:</h4>
        <ul>
          ${lessonData.lessonContent.keyPoints.map(point => `<li>${point}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="cocktails-section">
      <h3>This Lesson's Cocktails</h3>
      <div class="cocktail-grid">
        ${lessonData.cocktails.map(cocktail => createCocktailCard(lessonData.lesson, cocktail)).join('')}
      </div>
    </div>
  `;
}

function createCocktailCard(lessonNum, cocktail) {
  const canMake = checkCanMake(cocktail.ingredients);
  const key = `lesson-${lessonNum}-${cocktail.name}`;
  const isCompleted = window.state && window.state.completed[key];
  const notes = window.state && window.state.notes[key] || '';
  
  return `
    <div class="cocktail-card ${canMake ? 'can-make' : ''}">
      <h4>${cocktail.name}</h4>
      <p class="cocktail-meta">${cocktail.family} • ${cocktail.glass}</p>
      <p class="can-make-status">
        ${canMake ? '✅ You can make this!' : '🛒 Missing ingredients'}
      </p>
      <div class="cocktail-actions">
        <button class="btn small" onclick="openCocktailModal(${lessonNum}, '${cocktail.name.replace(/'/g, "\\'")}')">
          View Recipe
        </button>
        <button class="btn small ${isCompleted ? '' : 'primary'}" onclick="toggleCompleted('${key}')">
          ${isCompleted ? 'Completed ✓' : 'Mark Done'}
        </button>
      </div>
      <textarea 
        class="tasting-notes" 
        placeholder="Tasting notes..."
        onchange="saveTastingNotes('${key}', this.value)"
      >${notes}</textarea>
    </div>
  `;
}

// Enhanced modal function
function openCocktailModal(lessonNum, cocktailName) {
  const lessonData = CURRICULUM.find(l => l.lesson === lessonNum);
  const cocktail = lessonData?.cocktails.find(c => c.name === cocktailName);
  
  if (!cocktail) return;

  document.getElementById('modal-body').innerHTML = `
    <h3>${cocktail.name}</h3>
    <p class="cocktail-meta">${cocktail.family} • ${cocktail.glass}</p>
    
    <div class="recipe-section">
      <h4>Ingredients</h4>
      <ul>
        ${cocktail.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
      </ul>
    </div>

    <div class="recipe-section">
      <h4>Method</h4>
      <p>${cocktail.method}</p>
    </div>

    <div class="recipe-section">
      <h4>Garnish</h4>
      <p>${cocktail.garnish}</p>
    </div>

    ${cocktail.story ? `
      <div class="recipe-section">
        <h4>Story & Context</h4>
        <p>${cocktail.story}</p>
      </div>
    ` : ''}

    ${cocktail.technique ? `
      <div class="recipe-section">
        <h4>Technique Notes</h4>
        <p>${cocktail.technique}</p>
      </div>
    ` : ''}

    ${cocktail.notes ? `
      <div class="recipe-section">
        <h4>Additional Notes</h4>
        <p>${cocktail.notes}</p>
      </div>
    ` : ''}
  `;

  document.getElementById('cocktail-modal').classList.add('show');
}

// Initialize when this module loads
document.addEventListener('DOMContentLoaded', function() {
  // Update lesson list if core app is already loaded
  if (window.buildLessonList) {
    window.buildLessonList();
  }
  
  // Override the core app's openCocktailModal with our enhanced version
  window.openCocktailModal = openCocktailModal;
  
  // Make loadLesson globally available
  window.loadLesson = loadLesson;
  
  // Load first lesson if we're starting fresh
  if (window.state && window.state.currentLesson === 1) {
    loadLesson(1);
  }
});