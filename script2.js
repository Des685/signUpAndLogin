const loginForm = document.getElementById('loginForm');

//coreect login credentials
const validEmail = "desmondmathebula010@gmail.com";
const validPassword = "0607905896";

loginForm.addEventListener('submit',function(event){
    //prevent page from refreshing
    event.preventDefault;

    const givenEmail = document.getElementById('email').value;
    const givenPassword =  document.getElementById('password').value;
    
    //validate
    if(givenEmail===validEmail && givenPassword===validPassword){
        alert('Login successful')}
    else {//failure
        alert('Invalid email or password, try again')}
});