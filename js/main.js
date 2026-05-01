

document.addEventListener('DOMContentLoaded', () => {
    
    const clockElement = document.getElementById('live-clock');
    if (clockElement) {
        updateClock();
        setInterval(updateClock, 1000);
    }

    function updateClock() {
        const now = new Date();
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        
        const dayName = days[now.getDay()];
        const day = String(now.getDate()).padStart(2, '0');
        const month = months[now.getMonth()];
        const year = now.getFullYear();
        
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        
        const timeString = `${dayName}, ${day} ${month} ${year} — ${hours}:${minutes}:${seconds}`;
        clockElement.textContent = timeString;
    }

    const membershipBtn = document.getElementById('toggle-membership');
    const membershipContent = document.getElementById('membership-content');
    
    if (membershipBtn && membershipContent) {
        membershipBtn.addEventListener('click', () => {
            if (membershipContent.style.display === 'block') {
                membershipContent.style.display = 'none';
                membershipBtn.textContent = 'Show Membership Benefits';
            } else {
                membershipContent.style.display = 'block';
                membershipBtn.textContent = 'Hide Membership Benefits';
            }
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent page refresh
            
            const confirmed = window.confirm('Thank you! Your message has been submitted. Would you like to clear the form?');
            
            if (confirmed) {
                contactForm.reset();
            }
        });
    }
});
