const loadPhones = async (searchText='oppo', dataLimit) => {
    try {
        const url = `https://openapi.programming-hero.com/api/phones?search=${searchText}`;
        const res = await fetch(url);
        const data = await res.json();
        displayPhones(data.data, dataLimit);
    } catch (error) {
        console.error('Error fetching phones:', error);
    }
}

const displayPhones = (phones, dataLimit) => {
    const phoneContainer = document.getElementById('phone-container');
    const showAllContainer = document.getElementById('show-all-container');
    const noResults = document.getElementById('no-results');
    
    // Clear previous results
    phoneContainer.innerHTML = '';
    
    // Display no phones found
    if(phones.length === 0) {
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
    }

    // Display show all button if there are more than 12 phones
    if(dataLimit && phones.length > 12) {
        phones = phones.slice(0, 12);
        showAllContainer.classList.remove('hidden');
    } else {
        showAllContainer.classList.add('hidden');
    }

    // Display all phones
    phones.forEach(phone => {
        const phoneCard = document.createElement('div');
        phoneCard.classList.add('phone-card');
        phoneCard.innerHTML = `
            <img src="${phone.image}" alt="${phone.phone_name}">
            <h3>${phone.phone_name}</h3>
            <p>Brand: ${phone.brand}</p>
            <button onclick="loadPhoneDetails('${phone.slug}')" class="btn btn-primary">Show Details</button>
        `;
        phoneContainer.appendChild(phoneCard);
    });

    // Stop loader
    toggleSpinner(false);
}

const processSearch = (dataLimit) => {
    toggleSpinner(true);
    const searchField = document.getElementById('search-input');
    const searchText = searchField.value;
    loadPhones(searchText, dataLimit);
}

// Search button click
document.getElementById('search-btn').addEventListener('click', function() {
    processSearch(12);
});

// Search input enter key
document.getElementById('search-input').addEventListener('keypress', function(e) {
    if(e.key === 'Enter') {
        processSearch(12);
    }
});

const toggleSpinner = isLoading => {
    const loader = document.getElementById('loader');
    if(isLoading) {
        loader.classList.remove('hidden');
    } else {
        loader.classList.add('hidden');
    }
}

// Show All button click
document.getElementById('btn-show-all').addEventListener('click', function() {
    processSearch();
});

// Load phone details
const loadPhoneDetails = async id => {
    try {
        const url = `https://openapi.programming-hero.com/api/phone/${id}`;
        const res = await fetch(url);
        const data = await res.json();
        displayPhoneDetails(data.data);
    } catch (error) {
        console.error('Error fetching phone details:', error);
    }
}

// Display modal details
const displayPhoneDetails = phone => {
    const modalDetails = document.getElementById('modal-details');
    // Default placeholder for missing details
    const memory = phone.mainFeatures?.memory ? phone.mainFeatures.memory : 'No Information available';
    const displaySize = phone.mainFeatures?.displaySize ? phone.mainFeatures.displaySize : 'No Information available';
    const chipSet = phone.mainFeatures?.chipSet ? phone.mainFeatures.chipSet : 'No Information available';
    const storage = phone.mainFeatures?.storage ? phone.mainFeatures.storage : 'No Information available';
    const releaseDate = phone.releaseDate ? phone.releaseDate : 'No Release Date Found';
    const sensors = phone.mainFeatures?.sensors ? phone.mainFeatures.sensors.join(', ') : 'No Information available';
    const wlan = phone.others?.WLAN ? phone.others.WLAN : 'No Information available';
    const bluetooth = phone.others?.Bluetooth ? phone.others.Bluetooth : 'No Information available';
    const gps = phone.others?.GPS ? phone.others.GPS : 'No Information available';
    const nfc = phone.others?.NFC ? phone.others.NFC : 'No Information available';
    const usb = phone.others?.USB ? phone.others.USB : 'No Information available';

    modalDetails.innerHTML = `
        <div class="modal-img-container">
            <img src="${phone.image}" alt="${phone.name}">
        </div>
        <h3 class="modal-title">${phone.name}</h3>
        <p class="modal-desc">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
        <div class="modal-info">
            <p><span>Storage:</span> ${storage}</p>
            <p><span>Display Size:</span> ${displaySize}</p>
            <p><span>Chipset:</span> ${chipSet}</p>
            <p><span>Memory:</span> ${memory}</p>
            <p><span>Slug:</span> ${phone.slug}</p>
            <p><span>Release data:</span> ${releaseDate}</p>
            <p><span>Brand:</span> ${phone.brand}</p>
            <p><span>GPS:</span> ${gps}</p>
            <p><span>Sensors:</span> ${sensors}</p>
            <p><span>WLAN:</span> ${wlan}</p>
            <p><span>Bluetooth:</span> ${bluetooth}</p>
            <p><span>NFC:</span> ${nfc}</p>
            <p><span>USB:</span> ${usb}</p>
        </div>
    `;

    // Open Modal
    const modal = document.getElementById('phone-modal');
    modal.classList.add('active');
}

// Close Modal Logic
const modal = document.getElementById('phone-modal');
const closeBtn = document.querySelector('.close-btn');

closeBtn.onclick = function() {
    modal.classList.remove('active');
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.classList.remove('active');
    }
}

// Initial Load
loadPhones('oppo', 12);
