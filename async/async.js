import data from './users.json' with { type: 'json' };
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
  localStorage.clear();
});

getAllCards.addEventListener('click', async () => {
  errorText.textContent = '';
  loadingText.style.display = 'block';
  usersContainer.innerHTML = '';
  try {
    await getUsers();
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

    const deleteBtn = usersClone.getElementById('delete-specific-card-js');
    deleteBtn.addEventListener('click', () => {
      cardElement.remove();
      localStorage.clear();
    });

    usersContainer.appendChild(usersClone);
  });
}

async function getUsers() {
  const localData = localStorage.getItem('users');

  if (localData) {
    console.log(JSON.parse(localData));
    return
  }
  await new Promise(resolve => {
    setTimeout(() => {
      resolve();
    }, 1000);
  });
  const response = await fetch('./users.json');
  if (!response.ok) {
    throw new Error('ошибка')
  }
  const users = await response.json();
  localStorage.setItem('users', JSON.stringify(users));
}

