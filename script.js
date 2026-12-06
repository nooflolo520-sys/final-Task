const welcomeBtn = document.getElementById('welcomeBtn');
const welcomeMessage = document.getElementById('welcomeMessage');
const toggleReBtn = document.getElementById('toggleReBtn');
const referencesSection = document.getElementById('references');

welcomeBtn.addEventListener('click', function() {
    welcomeMessage.textContent = 'مرحبًا بك في بحث التجارة الإلكترونية!';
});

toggleReBtn.addEventListener('click', function() {
    if (referencesSection.style.display === 'none') {
        referencesSection.style.display = 'block';
    } else {
        referencesSection.style.display = 'none';
    }
});
