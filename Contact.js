function showNotification(message, isSuccess = true) {
      const notification = document.getElementById('notification');
      notification.textContent = message;
      notification.style.background = isSuccess ? '#2ecc71' : '#e74c3c';
      notification.style.display = 'block';
      
      setTimeout(() => {
        notification.style.display = 'none';
      }, 3000);
    };

    function showSidebar() {
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'flex'
}
function hideSidebar() {
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'none'
}

// let books = document.querySelector('#looks')
// books.onclick = function () {
//     alert('Thanks for coming')
// }

document.getElementById("modeBtn").onclick = function(){
            if(document.body.style.background === "black"){
                document.body.style.background = "white";
                document.body.style.color = "black"
            } else {
                document.body.style.background = "black"
                document.body.style.color = "white"
            }
        }

const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () =>
{
    container.classList.add("active");
});

loginBtn.addEventListener('click', () =>
{
    container.classList.remove("active");
});

// const text = document.getElementById('text');
const email = document.getElementById('email');
const password = document.getElementById('password');
const form = document.getElementById('form')
const errorElement = document.getElementById('error');

form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (name.value === '' || name == null) {
        messages.push('Name is required')
    }

    if(password.value.length <= 6) {
        messages.push('password must be longer than 6 characters')
    }
    if(password.value.length >= 20) {
        messages.push('password must be less than 20 characters')
    }

    if (password.value === 'password') {
        messages.push('password cannot be password')
    }

    if (messages.length > 0){
        e.preventDefault()
       errorElement.innerTex = messages.join(', ')
    }
});