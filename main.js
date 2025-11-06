async function chamar() {

    const id = Math.floor(Math.random() * 50) + 1;  
    

    const resposta = `https://api.disneyapi.dev/character/${id}`;

    document.getElementById("nome").innerHTML = `<p>Buscando personagem...</p>`;
    document.getElementById("personagem").innerHTML = ``; 

    try {
        const resp = await fetch(resposta);
        

        if (!resp.ok) {
            throw new Error(`Erro na requisição: ${resp.status}`);
        }

        const obj = await resp.json();
        const person = obj.data;
        

        if (!person || !person.name) {
             document.getElementById("nome").innerHTML = `<p>Personagem não encontrado. Tente novamente!</p>`;
             return;
        }

        const imageUrl = person.imageUrl 
            ? person.imageUrl 
            : 'https://via.placeholder.com/300?text=Imagem+N%C3%A3o+Dispon%C3%ADvel'; 
            
        document.getElementById("personagem").innerHTML = `<img src="${imageUrl}" alt="Imagem de ${person.name}">`;
        
        document.getElementById("nome").innerHTML = `<h2>${person.name}</h2>`;

    } catch (error) {
        console.error("Ocorreu um erro ao buscar o personagem:", error);
        document.getElementById("nome").innerHTML = `<p>Erro ao carregar o personagem. Verifique o console ou a API.</p>`;
    }
}

