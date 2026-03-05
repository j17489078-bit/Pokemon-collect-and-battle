const input = document.getElementById('poke-input');
const addBtn = document.getElementById('add-btn');
const clearBtn = document.getElementById('clear-btn');
const grid = document.getElementById('card-grid');
const shinyToggle = document.getElementById('shiny-toggle');

// 1. Function to fetch and create cards
const fetchPokemon = async (nameOrId) => {
    const query = nameOrId || input.value.toLowerCase().trim();
    if (!query) return;

    try {
        const response = await fetch(`https://pokeapi.co{query}`);
        if (!response.ok) throw new Error("Not found");
        const data = await response.json();
        
        createCard(data, shinyToggle.checked);
        if (!nameOrId) input.value = ''; // Only clear input if manual search
    } catch (err) {
        if (!nameOrId) alert("Pokémon not found!");
    }
};

// 2. Function to build the card HTML
const createCard = (data, isShiny) => {
    const card = document.createElement('div');
    card.className = `poke-card ${isShiny ? 'is-shiny' : ''}`;
    
    // Choose sprite based on shiny toggle
    const sprite = isShiny 
        ? data.sprites.other['official-artwork'].front_shiny 
        : data.sprites.other['official-artwork'].front_default;

    card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center;">
            <small>${isShiny ? '⭐ SHINY' : 'BASIC'}</small>
            <strong style="color: #ffd700">${data.stats[0].base_stat} HP</strong>
        </div>
        <img src="${sprite}" alt="${data.name}">
        <h2 style="text-transform: capitalize; margin: 10px 0;">${data.name}</h2>
        <div class="types">
            ${data.types.map(t => `<span class="type-tag ${t.type.name}">${t.type.name}</span>`).join('')}
        </div>
        <p style="font-size: 0.7rem; color: #aaa; margin-top: 10px;">#${data.id.toString().padStart(3, '0')}</p>
    `;

    grid.prepend(card);
};

// 3. Load starter cards on startup (March 2026 update)
const initApp = () => {
    const starters = ['bulbasaur', 'charmander', 'squirtle'];
    starters.forEach(name => fetchPokemon(name));
};

// Event Listeners
addBtn.addEventListener('click', () => fetchPokemon());
clearBtn.addEventListener('click', () => grid.innerHTML = '');
input.addEventListener('keypress', (e) => { if (e.key === 'Enter') fetchPokemon(); });

// Run Init
initApp();
