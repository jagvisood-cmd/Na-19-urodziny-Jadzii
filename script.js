function closeOverlay() {
    const overlay = document.getElementById('welcomeOverlay');
    overlay.style.opacity = '0';
    overlay.style.visibility = 'hidden';
}

// Function to handle card clicks and reveal hidden messages
function revealMessage(card) {
    const label = card.querySelector('.box-label');
    const icon = card.querySelector('.icon');
    const message = card.querySelector('.hidden-message');
    
    // Check if the message is already displayed
    if (message.style.display !== 'block') {
        label.style.display = 'none';
        icon.innerHTML = '💝'; // Change the icon to a love heart
        message.style.display = 'block';
        card.style.background = '#fff0f3';
        card.style.borderStyle = 'solid';
    }
}