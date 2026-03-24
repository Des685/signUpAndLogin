const signUpform = document.getElementById('sign-up-form');

//listen for form submission
signUpform.addEventListener('submit',function(event){
    //prevent page refresh when clicked
    event.preventDefault()

    //get user inputs
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const ConfirmPassword = document.getElementById('confirm-password').value;

    // validation 1: check if email is valid
    if(!isValidEmail(email)){
        alert('Email is not valid')
        return;
    }

    //validation 2: check if password is 8 character or more
    if(password.length<8){
        alert('Password must be at least characters ')
        return;
    }

    //validation 3: make sure confirm password=password
    if(ConfirmPassword!== password){
        alert('Passwords do not match')
        return;
    }

    //if all validations pass
    alert('Sign Up successful')

    //email validation funtion-must be defined!
    function isValidEmail(email){
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);

    }
})


