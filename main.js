
let file = document.querySelector('#avatar');
let Fname = document.querySelector('#Fname');
let email = document.querySelector('#email');
let user = document.querySelector('#Gituser');
let error = document.querySelector('.box-error');
let BoxText = document.querySelector('.box-text');
let avatar = document.querySelector('.avatar');
let firstBox = document.querySelector('.first');
let changed = document.querySelector('.changed');
let generate = document.querySelector('.generate');


const MAX_SIZE = 0.5 * 1024 * 1024;

file.addEventListener('change', function () { 
    if (file.files.length > 0) {

        // check file size 
        if (file.files[0].size > MAX_SIZE) {
            BoxText.style.color = 'rgb(245, 116, 99)'
            changed.textContent = 'File is too large, Please upload a photo under 500KB'
        } else {
                changed.textContent = 'Upload your photo (JPG or PNG, max size : 500KB)'
                BoxText.style.color = 'gray'
            avatar.innerHTML = `
            <img class="selected-img" src="${URL.createObjectURL(file.files[0])}" alt="avatar">
            <div class="control-img">
                <p class="R-img">Remove image</p>
                <label class="selected-text" for="avatar">Change image</label>
            </div>
            `
            document.querySelector('.selected-img').style.padding = '0';
            document.querySelector('.R-img').addEventListener('click', function (event) { 
                
                event.preventDefault();
    
                avatar.innerHTML = `
                <img src="assets/images/icon-upload.svg" alt="">
                <p class="text">Drag and drop or click to upload</p>
                `
                file.value = ''
            })

        }
    }
});

email.onkeyup = function () {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (regex.test(email.value) || email.value === '') {
        email.style.border = 'gray 1px solid';
        error.style.display = 'none';
    } else {
        email.style.border = '2px solid red';
        error.style.display = 'flex';
    }
}
document.addEventListener("DOMContentLoaded", function () {
    const inputs = document.querySelectorAll('input');
    inputs.forEach((input, index) => {
        input.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {

                e.preventDefault();
    
    
                if (index < inputs.length - 1) {
                    inputs[index + 1].focus();
                }
            }
        })
    })
})

generate.onclick = function (e) {
    e.preventDefault();
    const reader = new FileReader()

    if (file.files && Fname.value && email.value && user.value) {

        reader.onload = function () { 
            localStorage.setItem('avatar', reader.result);
        }
        localStorage.setItem('Fname', Fname.value);
        localStorage.setItem('email', email.value);
        localStorage.setItem('user', user.value);

        window.location.href = 'ticket.html';
    } 
    reader.readAsDataURL(file.files[0]);
}