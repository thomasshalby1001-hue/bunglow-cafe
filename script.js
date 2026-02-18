document.addEventListener('DOMContentLoaded', () => {
    // Simple smooth scroll or interaction logic
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all
            navItems.forEach(nav => nav.classList.remove('active'));

            // Add active class to clicked
            item.classList.add('active');

            // In a real app, this would navigate or scroll
            console.log(`Navigating to ${item.querySelector('span:last-child').textContent}`);
        });
    });

    console.log('Bungalow Cafe loaded!');
});
