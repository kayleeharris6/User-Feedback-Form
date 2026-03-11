const form= document.getElementById('feedback-form');

const username= document.getElementById('username');
const email= document.getElementById('email');
const feedback= document.getElementById('comments');

const nameCounter= document.getElementById('name-counter');
const emailCounter= document.getElementById('email-counter');
const feedbackCounter= document.getElementById('comments-counter'); 

const feedbackdisplay= document.getElementById('submitted-feedback');

form.addEventListener('input', function(event) {

    if (event.target.id === 'username') {
    nameCounter.textContent = username.value.length + '/50';
    }

    if (event.target.id === 'email') {
    emailCounter.textContent = email.value.length100 + '/100';
    }

    if (event.target.id === 'comments') {
    feedbackCounter.textContent = feedback.value.length + '/500';
    }

}); 

form.addEventListener('mouseover', function(event) {

    if (event.target.id === 'username') {
    username.title = 'Please enter your name (max 50 characters)';
    }

    if (event.target.id === 'email') {
    email.title = 'Please enter your email (max 100 characters)';
    }

    if (event.target.id === 'comments') {
    feedback.title = 'Please enter your feedback (max 500 characters)';
    }

});

form.addEventListener('click', function(event) {
    event.stopPropagation();
});

document.addEventListener('click', function(event) {
    event.stopPropagation();
});     

document.body.addEventListener('click', function() {
    console.log('Background clicked');
});

form.addEventListener('submit', function(event) {
    event.preventDefault();

    if(username.value === '' || email.value === '' || feedback.value === '') {
        alert('Please fill out all fields before submitting.');
        return;
    }

    const newFeedback = document.createElement('p');
    newFeedback.textContent = `Name: ${username.value}, Email: ${email.value}, Feedback: ${feedback.value}`;

    feedbackdisplay.appendChild(newFeedback);

    form.reset();

    nameCounter.textContent = '0/50';
    emailCounter.textContent = '0/100';
    feedbackCounter.textContent = '0/500';
});

    