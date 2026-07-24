const toggleAuth = document.getElementById('toggleAuth');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const signupFields = document.getElementById('signupFields');
const forgotLink = document.getElementById('forgotLink');

let isSignUp = false;

toggleAuth.addEventListener('click', (e) => {
    e.preventDefault();
    isSignUp = !isSignUp;

    if (isSignUp) {
        // Switch to Sign Up Mode
        formTitle.innerText = "💖 SIGN UP 💖";
        submitBtn.innerText = "Sign up";
        toggleAuth.innerText = "Sign in";
        signupFields.classList.remove('hidden');
        forgotLink.style.display = 'none';
    } else {
        // Switch back to Login Mode
        formTitle.innerText = "💖 LOGIN 💖";
        submitBtn.innerText = "Sign in";
        toggleAuth.innerText = "Sign up";
        signupFields.classList.add('hidden');
        forgotLink.style.display = 'inline';
    }
});