const usersTemplate = document.getElementById('user-card-template');
const usersContainer = document.getElementById('users-cards-container-js');
const deleteAllCards = document.getElementById('delete-all-cards');
const deleteSpecificCard = document.getElementById('delete-specific-card');
const getAllCards = document.getElementById('get-all-cards');
const loadingText = document.getElementById('loading-js');
const errorText = document.getElementById('error-message-js');

deleteAllCards.addEventListener('click', () => {
  usersContainer.innerHTML = '';
  usersContainer.style.display = 'none';
  localStorage.removeItem('users');
});

getAllCards.addEventListener('click', async () => {
  errorText.textContent = '';
  loadingText.style.display = 'block';
  usersContainer.innerHTML = '';
  try {
    const data = await getUsers();
    loadingText.style.display = 'none';
    usersContainer.style.display = 'flex';
    renderCards(data.users);
  } catch (error) {
    loadingText.style.display = 'none';
    errorText.textContent = `❌ Ошибка: ${error.message}`;
  }
});

function renderCards(users) {
  users.forEach(card => {
    const usersClone = usersTemplate.content.cloneNode(true);
    const cardElement = usersClone.querySelector('.user-card')
    usersClone.querySelector('.id').textContent = card.id;
    usersClone.querySelector('.name').textContent = card.name;
    usersClone.querySelector('.surname').textContent = card.surname;
    usersClone.querySelector('.email').textContent = card.email;
    usersClone.querySelector('.age').textContent = card.age;
    usersClone.querySelector('.hobby').textContent = card.hobby;

    const deleteBtn = usersClone.querySelector('.delete-specific-card');
    deleteBtn.addEventListener('click', () => {
      const rawData = localStorage.getItem('users');
      const craftedData = JSON.parse(rawData);
      const filteredUsers = craftedData.users.filter(user => {
        return user.id !== card.id
      });
      const updatedData = { users: filteredUsers }
      localStorage.setItem('users', JSON.stringify(updatedData));
      cardElement.remove();
    });

    usersContainer.appendChild(usersClone);
  });
}

async function getUsers() {
  const localData = localStorage.getItem('users');

  if (localData) {
    return JSON.parse(localData);
  }
  return new Promise(resolve => {
    setTimeout(async () => {
      const response = await fetch('./users.json');
      if (!response.ok) {
        throw new Error('ошибка')
      }
      const users = await response.json();
      localStorage.setItem('users', JSON.stringify(users));
      resolve(users);
    }, 1000);
  });

}

