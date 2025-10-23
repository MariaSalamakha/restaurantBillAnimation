const buttonCalcul = document.querySelector('#sumButton');
buttonCalcul.addEventListener('click', calculateAmount);

const dateButton = document.querySelector('#dateButton');
dateButton.addEventListener('click', showDate);

function showDate(e) {
    dateOptions.style.display = "block";
    e.preventDefault();
}

function calculateAmount(e) {
    e.preventDefault();
    const food = document.querySelector('#food').value;
    const drinks = document.querySelector('#drinks').value;
    const desserts = document.querySelector('#desserts').value;
    const people = document.querySelector('#people').value;

    if(food ==="" || drinks ==="" || desserts ==="" || people < 1) {
        Swal.fire({
            title: 'Error!',
            text: 'Please fill out all the information!',
            icon: 'error',
            confirmButtonText: 'Ok'
        })
    }
    let foodPerPerson = food/ people;
    let drinksPerPerson = drinks/ people;
    let dessertsPerPerson = desserts/ people;
    let totalPerPerson = foodPerPerson + drinksPerPerson + dessertsPerPerson;
    
    foodPerPerson = foodPerPerson.toFixed(2);
    drinksPerPerson = drinksPerPerson.toFixed(2);
    dessertsPerPerson = dessertsPerPerson.toFixed(2);
    totalPerPerson = totalPerPerson.toFixed(2);

    document.querySelector('#dividedFood').textContent = foodPerPerson;
    document.querySelector('#dividedDrinks').textContent = drinksPerPerson;
    document.querySelector('#dividedDesserts').textContent = dessertsPerPerson;
    document.querySelector('#dividedTotal').textContent = totalPerPerson;
}
gsap.to("#container", {y: 20, duration: 2, delay: 1, opacity: 1})
gsap.to ("#sumButton", {scale: 1.1, delay: 5, duration: 2})
gsap.to ("#dateButton", {scale: 1.1, delay: 6, duration: 2})
gsap.to (".center", {x: 20, delay: 3, duration: 2, opacity: 1, ease: "bounce"})