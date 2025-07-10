let photo = localStorage.getItem('avatar');
let Fullname = localStorage.getItem('Fname');
let e_mail = localStorage.getItem('email');
let userName = localStorage.getItem('user');
let header = document.querySelector('.header');
let image = document.querySelector('.image');
let fname = document.querySelector('.name');
let gitUS = document.querySelector('.gitUS');

// console.log(Fname)


window.onload = function () {
    if (photo && Fullname && e_mail && userName) { 
        header.innerHTML = `
                <h1>
                    Congrats, <span id="Fname">${Fullname}</span>! <br> 
                    Your ticket is ready.
                </h1>
                <p>
                    We've Emailed your ticket to <br> 
                    <span>${e_mail}</span> and will send <br>
                    updates in the run to level up to the event
                </p>
        `
        image.innerHTML = `
            <img src="${photo}" alt="avatar">
        `
        fname.textContent = Fullname;
        gitUS.textContent = userName;
    }

} 
