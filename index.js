
async function getPokemon(url) {
    const res = await fetch(url);
    const data = await res.json();
    return {
        name: data.name,
        image: data.sprites.front_default
    };
}


let currentOffset = 0;
const limit = 20;

async function getData(offset = 0) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/?offset=${offset}&limit=${limit}`);
    const data = await response.json();
    const results = data.results;

    const pokemons = await Promise.all(
        results.map(pokemon => getPokemon(pokemon.url))
    );

    // Clear body
    document.body.innerHTML = '';

    // Container for cards
    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.flexWrap = 'wrap';
    container.style.justifyContent = 'center';
    container.style.gap = '16px';
    container.style.padding = '16px';
    container.style.maxWidth = '480px';
    container.style.margin = '0 auto';

    pokemons.forEach(pokemon => {
        const card = document.createElement('div');
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.alignItems = 'center';
        card.style.background = '#fff';
        card.style.borderRadius = '12px';
        card.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
        card.style.padding = '12px';
        card.style.width = '120px';
        card.style.marginBottom = '8px';

        const img = document.createElement('img');
        img.src = pokemon.image;
        img.alt = pokemon.name;
        img.style.width = '80px';
        img.style.height = '80px';
        img.style.objectFit = 'contain';
        img.style.marginBottom = '8px';

        const name = document.createElement('span');
        name.textContent = pokemon.name;
        name.style.fontSize = '1rem';
        name.style.fontWeight = 'bold';
        name.style.textAlign = 'center';

        card.appendChild(img);
        card.appendChild(name);
        container.appendChild(card);
    });

    // Pagination controls
    const pagination = document.createElement('div');
    pagination.style.display = 'flex';
    pagination.style.justifyContent = 'center';
    pagination.style.gap = '16px';
    pagination.style.margin = '16px 0';

    const prevBtn = document.createElement('button');
    prevBtn.textContent = 'Previous';
    prevBtn.style.padding = '8px 16px';
    prevBtn.style.fontSize = '1rem';
    prevBtn.style.borderRadius = '8px';
    prevBtn.style.border = 'none';
    prevBtn.style.background = '#e0e0e0';
    prevBtn.style.color = '#333';
    prevBtn.style.cursor = 'pointer';
    prevBtn.disabled = offset === 0;
    prevBtn.onclick = () => {
        if (offset >= limit) {
            currentOffset -= limit;
            getData(currentOffset);
        }
    };

    const nextBtn = document.createElement('button');
    nextBtn.textContent = 'Next';
    nextBtn.style.padding = '8px 16px';
    nextBtn.style.fontSize = '1rem';
    nextBtn.style.borderRadius = '8px';
    nextBtn.style.border = 'none';
    nextBtn.style.background = '#1976d2';
    nextBtn.style.color = '#fff';
    nextBtn.style.cursor = 'pointer';
    nextBtn.onclick = () => {
        currentOffset += limit;
        getData(currentOffset);
    };

    pagination.appendChild(prevBtn);
    pagination.appendChild(nextBtn);

    document.body.appendChild(container);
    document.body.appendChild(pagination);
    return pokemons;
}

getData();