document.addEventListener('DOMContentLoaded', () => {
    const trackingForm = document.getElementById('tracking-form');
    const trackingInput = document.getElementById('tracking-number');
    const trackingResult = document.getElementById('tracking-result');

    // Simple, static tracking logic for demonstration
    const trackingData = {
        'GF123456789': 'Status: In transit, estimated delivery tomorrow.',
        'GF987654321': 'Status: Delivered on August 9, 2025.',
        'GF112233445': 'Status: Pending pickup.'
    };

    if (trackingForm) {
        trackingForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent the form from submitting normally

            const trackingNumber = trackingInput.value.trim().toUpperCase();

            if (trackingData[trackingNumber]) {
                trackingResult.textContent = trackingData[trackingNumber];
                trackingResult.style.color = 'green';
            } else {
                trackingResult.textContent = 'Error: Tracking number not found.';
                trackingResult.style.color = 'red';
            }
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you shortly.');
            contactForm.reset();
        });
    }
});