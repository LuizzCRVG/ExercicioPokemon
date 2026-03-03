async function buscarPokemon() {
    const pokemon = document.getElementById('pokemon').value.trim();
    try {
        const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            alert("Pokemon não encontrado");
            return;
        }

        document.getElementById('nomePokemon').innerText = `${data.name} #${data.id}`;
        document.getElementById('spritePokemon').src = data.sprites.front_default;
        document.getElementById('ataque1').innerHTML = `<strong>Ataque 1: </strong>${data.abilities[0].ability.name.toUpperCase()}`;
        document.getElementById('ataque2').innerHTML = `<strong>Ataque 2: </strong>${data.abilities[1].ability.name.toUpperCase()}`;

    } catch (error) {
        alert("Ocorreu um erro ao buscar o pokemon");
    }
}

function limpar() {
    document.getElementById('cep').value = '';
    document.getElementById('resultadoCep').innerText = '';
    document.getElementById('logradouro').innerText = '';
    document.getElementById('bairro').innerText = '';
    document.getElementById('cidade').innerText = '';
    document.getElementById('estado').innerText = '';
}