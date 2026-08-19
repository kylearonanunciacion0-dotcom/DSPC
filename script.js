// 1. Select the profile container
const profileContainer = document.querySelector('#profile-container');

// 2. Create the profile card
const profileCard = document.createElement('div');
profileCard.classList.add('profile-card');

// 3. Create the student's name which is Kyle 
const name = document.createElement('h2');
name.textContent = 'Kyle Anunciacion';
name.classList.add('student-name');

// 4. Create the student's bio (kailangan intimidating)
const bio = document.createElement('p');
bio.textContent = '"The most effective way to do it, is to do it." - Amelia Earheart';
bio.classList.add('student-bio');

// 5. Create the student's avatar
const avatar = document.createElement('img');
avatar.src = 'kylie.jpg';
avatar.alt = 'Student Avatar';
avatar.classList.add('student-avatar');

// 6. Append the elements to the profile card
profileCard.appendChild(avatar);
profileCard.appendChild(name);
profileCard.appendChild(bio);

// 7. Append the completed profile card to the container
profileContainer.appendChild(profileCard);