
  let input = document.getElementById('search-input');
  let button = document.getElementById('search-button');
  let creatureName = document.getElementById('creature-name');
  let creatureId = document.getElementById('creature-id');
  let weight = document.getElementById('weight');
  let height = document.getElementById('height');
  const typesContainer = document.getElementById('types');
  let specialAbility = document.getElementById('special');
  let specialAbilityDesc = document.getElementById('special-desc');
  let stats = [
    document.getElementById('hp'),
    document.getElementById('attack'),
    document.getElementById('defense'),
    document.getElementById('special-attack'),
    document.getElementById('special-defense'),
    document.getElementById('speed')
  ];



  window.onload = function () {
    input.value = '';
    clearResults();
    
  };

  function clearResults() {
  // clear text content / values for all result elements
  if (creatureName) creatureName.textContent = '';
  if (creatureId) creatureId.textContent = '';
  if (weight) weight.textContent = '';
  if (height) height.textContent = '';
  if (typesContainer) typesContainer.innerHTML = '';
  if (specialAbility) specialAbility.textContent = '';
  if (specialAbilityDesc) specialAbilityDesc.textContent = '';
  if (stats && stats.length) {
    stats.forEach(s => { if (s) s.textContent = ''; });
  }
}

function toCapitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

button.addEventListener('click', function() {
  if (input.value === '') {
    alert('Please enter a creature name or ID');
    return;
  }

  const value = input.value.trim();
  const query = isNaN(value) ? toCapitalize(value) : value;
  const url = `https://rpg-creature-api.freecodecamp.rocks/api/creature/${query}`;

  fetch(url)
      .then(response => {
        if (!response.ok) throw new Error('Creature not found');
        return response.json();
      })
      .then(data => {
  // Map general info
  creatureName.textContent = data.name.toUpperCase();
  creatureId.textContent = `#${data.id}`;
  console.log('i  did not passed here');
  weight.textContent = data.weight;
  console.log('i passed here');
  height.textContent = data.height;

  // ✅ Clear and display types properly
  
  typesContainer.innerHTML = '';
  data.types.forEach(t => {
    const typeElement = document.createElement('span');
    typeElement.textContent = t.name.toUpperCase();
    typesContainer.appendChild(typeElement);
  });

  // Special ability
  specialAbility.textContent = data.special.name;
  specialAbilityDesc.textContent = data.special.description;

  // Stats mapping
  data.stats.forEach((statObj, index) => {
    if (stats[index]) {
      stats[index].textContent = statObj.base_stat;
    }
  });
  // clear input
  input.value = '';
})

      .catch(error => {
        console.error('Error:', error);
        alert('Creature not found');
      });
  });




  

  

   

    