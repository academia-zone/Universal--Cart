// SUPPORT PAGE LOGIC

window.toggleFaq = function (element) {
    const parent = element.parentElement;
    parent.classList.toggle('active');
}

window.submitTicket = function () {
    window.showToast('Ticket submitted successfully! We will contact you soon.', 'success');
    document.querySelector('.ticket-form-card form').reset();
}

window.toggleChat = function () {
    const chat = document.getElementById('chat-widget');
    if (chat.style.display === 'none' || chat.style.display === '') {
        chat.style.display = 'block';
    } else {
        chat.style.display = 'none';
    }
}
