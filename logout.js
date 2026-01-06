// Auto-logout functionality
window.addEventListener('DOMContentLoaded', () => {
    // Perform logout request
    fetch('/auth/logout?v=1', {
        method: 'GET',
        credentials: 'include'
    })
    .then(response => {
        console.log('Logout response status:', response.status);
        // Redirect or handle logout success
        if (response.ok) {
            window.location.href = '/'; 
        } else {
            // Handle non-OK responses
            console.error('Logout failed with status:', response.status);
            // Still redirect after a delay
            setTimeout(() => {
                window.location.href = '/';
            }, 2000);
        }
    })
    .catch(error => {
        console.error('Logout error:', error);
        // Even on error, redirect after a delay
        setTimeout(() => {
            window.location.href = '/';
        }, 2000);
    });
});