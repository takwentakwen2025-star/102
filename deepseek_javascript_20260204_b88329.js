function logoutAdmin() {
    localStorage.removeItem('takween_admin_session');
    window.location.href = 'index.html';
}