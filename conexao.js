const form = document.getElementById('form-registrer');
const sucess = document.getElementById('sucess');
const ulUser = document.getElementById('ul-user');
const editIdField = document.getElementById('editId'); 

// --- FUNÇÃO RENDERIZAR ---
function loadUsers() {
    const users = JSON.parse(localStorage.getItem('usersRegistrer')) || [];
    ulUser.innerHTML = '';

    users.forEach(user => {
        const li = document.createElement('li');
        
        // O innerHTML PRECISA ficar aqui dentro do forEach
        // Usamos ${user.name}, ${user.mom}, etc., puxando do objeto
        li.innerHTML = `
            <div class="user-info">
                <strong>Nome:</strong> ${user.name} <br>
                <span style="font-size: 0.85em; color: #888;">
                    <strong>Mãe:</strong> ${user.mom} | <strong>Pai:</strong> ${user.father} <br>
                    <strong>Nasc:</strong> ${user.birthYear}
                </span>
            </div>
            
            <div class="user-actions">
                <button class="btn-edit" onclick="editUser(${user.id})">Editar</button>
                <button class="btn-delete" onclick="deleteUser(${user.id})" style="color: red;">Excluir</button>
            </div>
            <hr>
        `;
        ulUser.appendChild(li); 
    });
}

// FUNÇÃO DELETAR 
function deleteUser(id) {
    let users = JSON.parse(localStorage.getItem('usersRegistrer')) || [];
    users = users.filter(user => user.id !== id);

    localStorage.setItem('usersRegistrer', JSON.stringify(users));
    loadUsers(); 
}

// FUNÇÃO EDITAR
function editUser(id) {
    const users = JSON.parse(localStorage.getItem('usersRegistrer')) || [];
    const userToEdit = users.find(user => user.id === id);

    if (userToEdit) {
        //  cada dado vai para o seu respectivo ID de input
        document.getElementById('regName').value = userToEdit.name;
        document.getElementById('regMom').value = userToEdit.mom;
        document.getElementById('regFather').value = userToEdit.father;
        document.getElementById('dataSave').value = userToEdit.birthYear;

        // Guarda o id no campo oculto
        editIdField.value = userToEdit.id;

        // Muda o texto do botao
        form.querySelector('button').innerText = "Data Update";
    }
}

//CREATE e UPDATE
form.addEventListener('submit', function(evento) {
    evento.preventDefault();

    // Pegando os valores digitados
    const name = document.getElementById('regName').value;
    const mom = document.getElementById('regMom').value;
    const father = document.getElementById('regFather').value;
    const birthYear = document.getElementById('dataSave').value;
    
    // Faltava criar a variável que lê o campo oculto!
    const idForEdit = editIdField.value;

    let users = JSON.parse(localStorage.getItem('usersRegistrer')) || [];

    if (idForEdit) {
        //LOGICA DE UPDATE
        const index = users.findIndex(user => user.id == idForEdit); 
        users[index] = {
            id: Number(idForEdit),
            name, 
            mom, 
            father, 
            birthYear
        };
        sucess.innerText = "User Updated!";
    } else {
        //LOGICA DE CREATE
        const newUser = {
            id: Date.now(),
            name, 
            mom, 
            father, 
            birthYear
        };
        users.push(newUser);
        sucess.innerText = "User Saved!";
    }

    // Salva a nova lista e limpa tudo
    localStorage.setItem('usersRegistrer', JSON.stringify(users));
    
    form.reset();
    editIdField.value = ""; // Limpa o ID de edição
    form.querySelector('button').innerText = "Save"; // Volta o botão ao normal
    
    setTimeout(() => { sucess.innerText = ""; }, 3000);
    
    loadUsers();
});

// Carrega os usuários na tela assim que a página abre
loadUsers();