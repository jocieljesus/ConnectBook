// ---------- NOTIFICAÇÕES ----------
(function () {
  const bellWrap = document.getElementById('bellWrap');
  const panel = document.getElementById('notifPanel');
  const badge = document.getElementById('notifBadge');
  const markReadBtn = document.getElementById('markAllRead');
  if (!bellWrap || !panel) return;

  bellWrap.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('open');
    if (panel.classList.contains('open') && badge) {
      badge.style.display = 'none';
    }
  });

  document.addEventListener('click', (e) => {
    if (!bellWrap.contains(e.target)) panel.classList.remove('open');
  });

  if (markReadBtn) {
    markReadBtn.addEventListener('click', () => {
      panel.querySelectorAll('.notif-item').forEach(item => item.classList.add('read'));
      if (badge) badge.style.display = 'none';
    });
  }
})();

// ---------- SAIR (logout) ----------
(function () {
  const logoutBtn = document.getElementById('logoutBtn');
  if (!logoutBtn) return;

  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const confirmar = confirm('Deseja realmente sair da sua conta?');
    if (confirmar) {
      sessionStorage.setItem('justLoggedOut', '1');
      window.location.href = 'login.html';
    }
  });
})();
