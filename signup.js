const emailS = document.getElementById("emailS");
const errorMessage = document.getElementById("errorMSG");

const userData = {
    email: '',
    fname: '',
    lname: '',
    username: '',
    phone: '',
    password: '',
    pin: '',
    balance: ''
}
const allUsername = JSON.parse(localStorage.getItem('usernameList')) || [];

// Email Validator

function isEmailValid(mail) {
    if (typeof mail !== 'string') {
        return false;
    }

    const trimmedEmail = mail.trim().toLowerCase();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(trimmedEmail);
}

function isPasswordValid(password) {
      const regex =
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

      return regex.test(password);
}

const invEmail = () => {
    emailS.style.border = "1px solid #FB2C56";
    errorMessage.style.display = "block";
    errorMessage.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
                                <!-- Red Circle -->
                                <circle cx="16" cy="16" r="8" fill="#FB2C56" />

                                    <!-- Exclamation Line -->
                                <rect x="15.6" y="9.5" width="0.8" height="8" rx="0.4" fill="white" />

                                    <!-- Exclamation Dot -->
                                <circle cx="16" cy="20.5" r="0.8" fill="white" />
                            </svg> Email Username is missing`;
    emailS.focus();
    setTimeout(() => {
        errorMessage.style.display = "none";
        emailS.style.border = "1px solid #0066F5FF";
    }, 3000)
}

const empEmail = () => {
    emailS.style.border = "1px solid #FB2C56";
    errorMessage.style.display = "block";
    errorMessage.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
                                <!-- Red Circle -->
                                <circle cx="16" cy="16" r="8" fill="#FB2C56" />

                                    <!-- Exclamation Line -->
                                <rect x="15.6" y="9.5" width="0.8" height="8" rx="0.4" fill="white" />

                                    <!-- Exclamation Dot -->
                                <circle cx="16" cy="20.5" r="0.8" fill="white" />
                            </svg> Enter your email address`;
    emailS.focus();
    setTimeout(() => {
        errorMessage.style.display = "none";
        emailS.style.border = "1px solid #0066F5FF";
    }, 3000)
}

const btnSignUp = () => {
    if (emailS.value === "") {
        empEmail();
    } else {
        errorMessage.innerHTML = "";
        if (emailS.value.charAt(0) === '@') {
            invEmail();
        } else if (isEmailValid(emailS.value.toLowerCase()) === true) {

            const cUser = localStorage.getItem(`${emailS.value.trim().toLowerCase()}`);
            const cUs = JSON.parse(cUser);

            if (cUser && cUs.password !== "" && cUs.pin === "") {
                localStorage.setItem('currentUser', emailS.value.trim());
                emailS.value = '';
                window.location.href = 'create-pin.html';
            } else if (cUser && cUs.password !== "" && cUs.pin !== "") {
                alert('User Already Exist');
                emailS.value = '';
                window.location.href = 'login.html';
            } else {
                    userData.email = emailS.value;
                    userData.username = `@${emailS.value.slice(0,emailS.value.indexOf('@'))}`;

                    const userDataString = JSON.stringify(userData);
                    localStorage.setItem(`${userData.email}`, userDataString);
                    localStorage.setItem('currentUser', emailS.value.trim());
                    emailS.value = '';
                    window.location.href = "profile.html";
            }
        } else {
            errorMessage.style.display = "block";
            errorMessage.innerHTML = `Your email ${emailS.value} is Not Valid`
            emailS.focus();
            setTimeout(() => {
                errorMessage.style.display = "none";
                emailS.style.border = "1px solid #0066F5FF";
            }, 3000)
        }
    }
}
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const userName = document.getElementById("username");
const phone = document.getElementById("phone");
const password = document.getElementById("password");

firstName.addEventListener('input', () => {
    firstName.value = firstName.value.replace(/[^a-zA-Z]/g, '');
  });
  lastName.addEventListener('input', () => {
    lastName.value = lastName.value.replace(/[^a-zA-Z ]/g, '');
  });

const btnCreate = () => {
    if (firstName.value === '' || lastName.value === '' || userName.value === '' || phone.value === '' || password.value === '') {
        alert('Please fill all field')
    } else if (userName.value.charAt(0) !== '@') {
        alert(`Input Username as @${userName.value}`)
    } else if (phone.value.charAt(0) !== '0' || phone.value.length < 11) {
        alert('Phone Number is invalid')
    } else if (isPasswordValid(password.value) === false) {
        alert(`Enter a valid password\nMust be Alphanumeric and contain at least one special character`)
    } else if (allUsername.includes(userName.value.trim())) {
        alert('Username Taken Already');
        // console.log(allUsername.indexOf(userName.value.trim()));
    } else {
        const cUser = localStorage.getItem('currentUser');

        userData.email = cUser;
        userData.fname = firstName.value;
        userData.lname = lastName.value;
        userData.username = userName.value.trim();
        userData.phone = phone.value;
        userData.password = password.value;
        userData.balance = '0.00';

        allUsername.push(userName.value.trim());
        localStorage.setItem('usernameList', JSON.stringify(allUsername));

        const userDataString = JSON.stringify(userData);
        localStorage.setItem(`${cUser}`, userDataString);

        firstName.value = "";
        lastName.value = "";
        userName.value = "";
        phone.value = "";
        password.value = "";
        window.location.href = 'create-pin.html';
    }

}

