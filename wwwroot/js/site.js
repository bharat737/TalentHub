// Minimal JS to make buttons/menus work
function toggleMobileMenu() {
  const nav = document.getElementById('mobileNav');
  if (nav) nav.classList.toggle('active');
}
function closeMobileMenu() {
  const nav = document.getElementById('mobileNav');
  if (nav) nav.classList.remove('active');
}
function toggleSidebar() {
  const sidebar = document.getElementById('profileSidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar) sidebar.classList.toggle('active');
  if (overlay) overlay.classList.toggle('active');
}
function closeSidebar() {
  const sidebar = document.getElementById('profileSidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar) sidebar.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
}
function openLoginModal(){ openAuthModal('loginModal'); }
function openSignupModal(){ openAuthModal('signupModal'); }
function openAuthModal(id){
  closeAuthModal();
  const el = document.getElementById(id);
  if (el) el.style.display = 'block';
}
function closeAuthModal(){
  ['loginModal','signupModal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  });
}
function switchToSignup(){ openSignupModal(); }
function switchToLogin(){ openLoginModal(); }
function closeModal(){ const m = document.getElementById('jobModal'); if(m) m.style.display='none'; }
function showNotifications(){ alert('No new notifications 🙂'); }
function viewApplications(){ alert('Applications page coming soon'); }
function viewSavedJobs(){ alert('Saved jobs coming soon'); }
function openProfileModal(){ alert('Profile editor coming soon'); }
function openResumeModal(){ alert('Resume uploader coming soon'); }
function openSettingsModal(){ alert('Settings coming soon'); }
function showHelp(){ alert('Help center coming soon'); }
function logout(){ alert('Logged out (demo)'); }

// Demo data renderers (simple placeholders)
function searchJobs(){
  const grid = document.getElementById('jobsGrid');
  const loading = document.getElementById('loading');
  if (!grid) return;
  if (loading) loading.style.display = 'block';
  setTimeout(() => {
    if (loading) loading.style.display = 'none';
    grid.innerHTML = '';
    const jobs = [
      { title:'Frontend Engineer', company:'NovaSoft', loc:'Remote', tags:['React','TypeScript'], salary:'₹18–25 LPA', type:'Full-time' },
      { title:'Backend Engineer', company:'DataForge', loc:'Mumbai', tags:['.NET','SQL'], salary:'₹20–28 LPA', type:'Full-time' },
      { title:'UI/UX Designer', company:'PixelHub', loc:'Pune', tags:['Figma','UX'], salary:'₹10–16 LPA', type:'Contract' }
    ];
    jobs.forEach(j => {
      const card = document.createElement('div');
      card.className = 'job-card';
      card.innerHTML = `
        <div class="job-header">
          <div class="job-info">
            <div class="job-title">${{j.title}}</div>
            <div class="company-name">${{j.company}}</div>
            <div class="job-location">📍 ${{j.loc}}</div>
          </div>
          <div class="company-logo">${{j.company.substring(0,2).toUpperCase()}}</div>
        </div>
        <div class="job-details">
          ${{j.tags.map(t=>`<span class="job-tag">${{t}}</span>`).join('')}} 
          <span class="job-tag salary">${{j.salary}}</span>
          <span class="job-tag type">${{j.type}}</span>
        </div>
        <div class="job-footer">
          <span class="job-posted">Posted today</span>
          <button class="apply-btn" onclick="alert('Apply flow coming soon')">Apply</button>
        </div>`;
      grid.appendChild(card);
    });
  }, 600);
}

// Populate featured companies (on load)
window.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('companiesGrid');
  if (grid) {
    ['MetaSpark','QuantumPay','BlueLeaf','SkyNetics','HelioWorks','Craftive'].forEach(name => {
      const div = document.createElement('div');
      div.className = 'company-card';
      div.innerHTML = `
        <div class="company-card-logo">${{name.substring(0,2).toUpperCase()}}</div>
        <h3>${{name}}</h3>
        <div class="company-jobs">Open roles</div>`;
      grid.appendChild(div);
    });
  }
});
