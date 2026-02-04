// ===== نظام تخزين البيانات =====
class TakweenDatabase {
    constructor() {
        this.init();
    }
    
    init() {
        // تهيئة التخزين المحلي إذا كان فارغاً
        if (!localStorage.getItem('takween_users')) {
            localStorage.setItem('takween_users', JSON.stringify([]));
        }
        
        if (!localStorage.getItem('takween_companies')) {
            localStorage.setItem('takween_companies', JSON.stringify([]));
        }
        
        if (!localStorage.getItem('takween_jobs')) {
            localStorage.setItem('takween_jobs', JSON.stringify([]));
        }
        
        if (!localStorage.getItem('takween_trainings')) {
            localStorage.setItem('takween_trainings', JSON.stringify([]));
        }
        
        if (!localStorage.getItem('takween_applications')) {
            localStorage.setItem('takween_applications', JSON.stringify([]));
        }
        
        if (!localStorage.getItem('takween_stats')) {
            this.updateStats();
        }
    }
    
    // ===== المستخدمين =====
    getUsers() {
        return JSON.parse(localStorage.getItem('takween_users') || '[]');
    }
    
    saveUser(user) {
        const users = this.getUsers();
        user.id = Date.now();
        user.createdAt = new Date().toISOString();
        user.status = 'active';
        users.push(user);
        localStorage.setItem('takween_users', JSON.stringify(users));
        this.updateStats();
        return user;
    }
    
    getUserByEmail(email) {
        const users = this.getUsers();
        return users.find(user => user.email === email);
    }
    
    // ===== الشركات =====
    getCompanies() {
        return JSON.parse(localStorage.getItem('takween_companies') || '[]');
    }
    
    saveCompany(company) {
        const companies = this.getCompanies();
        company.id = Date.now();
        company.createdAt = new Date().toISOString();
        company.status = 'pending';
        company.subscription = 'free';
        companies.push(company);
        localStorage.setItem('takween_companies', JSON.stringify(companies));
        this.updateStats();
        return company;
    }
    
    // ===== الوظائف =====
    getJobs() {
        return JSON.parse(localStorage.getItem('takween_jobs') || '[]');
    }
    
    saveJob(job) {
        const jobs = this.getJobs();
        job.id = Date.now();
        job.createdAt = new Date().toISOString();
        job.status = 'active';
        jobs.push(job);
        localStorage.setItem('takween_jobs', JSON.stringify(jobs));
        this.updateStats();
        return job;
    }
    
    // ===== الدورات التدريبية =====
    getTrainings() {
        return JSON.parse(localStorage.getItem('takween_trainings') || '[]');
    }
    
    // ===== تحديث الإحصائيات =====
    updateStats() {
        const stats = {
            totalUsers: this.getUsers().length,
            totalCompanies: this.getCompanies().length,
            totalJobs: this.getJobs().length,
            totalTrainings: this.getTrainings().length,
            totalApplications: JSON.parse(localStorage.getItem('takween_applications') || '[]').length,
            updatedAt: new Date().toISOString()
        };
        
        localStorage.setItem('takween_stats', JSON.stringify(stats));
        return stats;
    }
    
    getStats() {
        return JSON.parse(localStorage.getItem('takween_stats') || '{}');
    }
}

// ===== تهيئة النظام =====
const db = new TakweenDatabase();
let currentUser = null;
let currentAdmin = null;

// ===== وظائف الصفحة الرئيسية =====
document.addEventListener('DOMContentLoaded', function() {
    // إظهار الصفحة بعد التحميل
    document.body.classList.add('loaded');
    
    // تحميل البيانات الأولية
    loadInitialData();
    
    // تحميل الوظائف
    loadJobs();
    
    // تحميل الدورات التدريبية
    loadTrainings();
    
    // تحديث الإحصائيات
    updateStatsDisplay();
    
    // التحقق من جلسة المستخدم
    checkUserSession();
    
    // إعداد مستمعي الأحداث
    setupEventListeners();
});

function loadInitialData() {
    // إضافة بيانات تجريبية إذا كانت فارغة
    const jobs = db.getJobs();
    if (jobs.length === 0) {
        const sampleJobs = [
            {
                title: "مطور ويب متدرب",
                company: "شركة التقنية",
                location: "دمشق",
                type: "تدريب",
                salary: "ممول بالكامل",
                description: "فرصة تدريبية في تطوير الويب باستخدام React.js و Node.js",
                field: "it",
                remote: false,
                requirements: ["خبرة أساسية في HTML/CSS", "معرفة جافاسكريبت", "حس إبداعي"]
            },
            {
                title: "محاسب مبتدئ",
                company: "بنك المستقبل",
                location: "حلب",
                type: "وظيفة",
                salary: "8,000 - 10,000 ل.س",
                description: "وظيفة محاسب مبتدئ في قسم المحاسبة بالبنك",
                field: "business",
                remote: false,
                requirements: ["شهادة جامعية في المحاسبة", "معرفة برامج المحاسبة", "دقة في العمل"]
            },
            {
                title: "مصمم جرافيك",
                company: "وكالة الإبداع",
                location: "عن بُعد",
                type: "تدريب تعاوني",
                salary: "ممول",
                description: "تدريب عملي في تصميم الجرافيك والعلامات التجارية",
                field: "design",
                remote: true,
                requirements: ["إتقان برامج Adobe", "حس فني", "خبرة في التصميم"]
            },
            {
                title: "مدير مشاريع متدرب",
                company: "مجموعة الصحة",
                location: "دمشق",
                type: "تدريب",
                salary: "ممول",
                description: "فرصة تدريبية في إدارة المشاريع الصحية",
                field: "business",
                remote: false,
                requirements: ["مهارات تنظيمية", "قدرة على العمل الجماعي", "معرفة أساسية بإدارة المشاريع"]
            }
        ];
        
        sampleJobs.forEach(job => db.saveJob(job));
    }
    
    // إضافة دورات تدريبية تجريبية
    const trainings = db.getTrainings();
    if (trainings.length === 0) {
        const sampleTrainings = [
            {
                title: "تطوير الويب المتكامل",
                category: "تكنولوجيا المعلومات",
                duration: "3 أشهر",
                level: "مبتدئ",
                description: "تعلم تطوير الويب من البداية وحتى الاحتراف",
                price: "مجاني",
                seats: 50,
                enrolled: 35
            },
            {
                title: "إدارة المشاريع الاحترافية",
                category: "إدارة الأعمال",
                duration: "شهرين",
                level: "متوسط",
                description: "احصل على شهادة PMP معتمدة",
                price: "25,000 ل.س",
                seats: 30,
                enrolled: 22
            },
            {
                title: "تحليل البيانات باستخدام Python",
                category: "علوم البيانات",
                duration: "4 أشهر",
                level: "متقدم",
                description: "تخصص في تحليل البيانات وتعلم الآلة",
                price: "40,000 ل.س",
                seats: 25,
                enrolled: 18
            }
        ];
        
        localStorage.setItem('takween_trainings', JSON.stringify(sampleTrainings));
    }
}

function loadJobs() {
    const jobs = db.getJobs();
    const container = document.getElementById('jobsContainer');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    jobs.slice(0, 4).forEach(job => {
        const jobCard = createJobCard(job);
        container.appendChild(jobCard);
    });
}

function createJobCard(job) {
    const jobCard = document.createElement('div');
    jobCard.className = 'job-card';
    
    jobCard.innerHTML = `
        <div class="job-header">
            <div>
                <h3 class="job-title">${job.title}</h3>
                <p class="job-company">${job.company}</p>
            </div>
            <span class="job-type">${job.type}</span>
        </div>
        
        <p style="margin-bottom: 15px; color: var(--gray);">${job.description}</p>
        
        <div class="job-details">
            <div class="job-detail">
                <i class="fas fa-map-marker-alt"></i>
                <span>${job.location}</span>
            </div>
            <div class="job-detail">
                <i class="fas fa-money-bill-wave"></i>
                <span>${job.salary}</span>
            </div>
            ${job.remote ? '<div class="job-detail"><i class="fas fa-laptop-house"></i> <span>عن بعد</span></div>' : ''}
        </div>
        
        <div class="job-footer">
            <span style="color: var(--gray); font-size: 14px;">${formatDate(job.createdAt)}</span>
            ${currentUser ? `
                <button class="btn btn-primary" onclick="applyForJob(${job.id})">
                    <i class="fas fa-arrow-left"></i>
                    التقديم
                </button>
            ` : `
                <button class="btn btn-primary" onclick="showLoginModal()">
                    <i class="fas fa-arrow-left"></i>
                    سجل لتقديم
                </button>
            `}
        </div>
    `;
    
    return jobCard;
}

function loadTrainings() {
    const trainings = db.getTrainings();
    const container = document.getElementById('trainingContainer');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    trainings.forEach(training => {
        const trainingCard = createTrainingCard(training);
        container.appendChild(trainingCard);
    });
}

function createTrainingCard(training) {
    const card = document.createElement('div');
    card.className = 'training-card';
    
    card.innerHTML = `
        <div class="training-image">
            <i class="fas fa-graduation-cap"></i>
        </div>
        <div class="training-content">
            <span class="training-category">${training.category}</span>
            <h3 style="margin-bottom: 10px;">${training.title}</h3>
            <p style="color: var(--gray); margin-bottom: 15px;">${training.description}</p>
            
            <div class="training-duration">
                <i class="far fa-clock"></i>
                <span>${training.duration}</span>
            </div>
            
            <div class="training-level">
                <i class="fas fa-signal"></i>
                <span>${training.level}</span>
            </div>
            
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 20px;">
                <div>
                    <span style="font-weight: 700; color: var(--primary);">${training.price}</span>
                    <span style="font-size: 12px; color: var(--gray);">/ للدورة</span>
                </div>
                <div style="font-size: 12px; color: var(--gray);">
                    <i class="fas fa-users"></i>
                    ${training.enrolled}/${training.seats} مقعد
                </div>
            </div>
            
            <button class="btn btn-primary" style="width: 100%; margin-top: 15px;" onclick="enrollInTraining(${trainings.indexOf(training)})">
                <i class="fas fa-book-open"></i>
                سجل الآن
            </button>
        </div>
    `;
    
    return card;
}

function updateStatsDisplay() {
    const stats = db.getStats();
    
    // تحديث الإحصائيات في الصفحة الرئيسية
    const usersElement = document.getElementById('statsUsers');
    const companiesElement = document.getElementById('statsCompanies');
    const jobsElement = document.getElementById('statsJobs');
    
    if (usersElement) usersElement.textContent = `${stats.totalUsers}+`;
    if (companiesElement) companiesElement.textContent = `${stats.totalCompanies}+`;
    if (jobsElement) jobsElement.textContent = `${stats.totalJobs}+`;
}

// ===== نظام المستخدمين =====
function checkUserSession() {
    const userSession = localStorage.getItem('takween_current_user');
    if (userSession) {
        currentUser = JSON.parse(userSession);
        updateUserInterface();
    }
    
    const adminSession = localStorage.getItem('takween_admin_session');
    if (adminSession) {
        currentAdmin = JSON.parse(adminSession);
    }
}

function updateUserInterface() {
    const authButtons = document.getElementById('authButtons');
    
    if (currentUser) {
        authButtons.innerHTML = `
            <div class="user-menu">
                <div class="user-avatar" onclick="toggleUserDropdown()">
                    ${currentUser.name.charAt(0)}
                </div>
                <div class="user-dropdown" id="userDropdown">
                    <div style="padding: 15px; border-bottom: 1px solid var(--light-gray);">
                        <strong>${currentUser.name}</strong>
                        <p style="font-size: 12px; color: var(--gray); margin-top: 5px;">${currentUser.email}</p>
                    </div>
                    ${currentUser.type === 'jobseeker' ? `
                        <a href="user-dashboard.html" class="user-dropdown-item">
                            <i class="fas fa-tachometer-alt"></i>
                            لوحة التحكم
                        </a>
                        <a href="#" class="user-dropdown-item" onclick="showProfileModal()">
                            <i class="fas fa-user"></i>
                            الملف الشخصي
                        </a>
                        <a href="#" class="user-dropdown-item">
                            <i class="fas fa-briefcase"></i>
                            طلباتي
                        </a>
                    ` : `
                        <a href="company-dashboard.html" class="user-dropdown-item">
                            <i class="fas fa-tachometer-alt"></i>
                            لوحة التحكم
                        </a>
                        <a href="#" class="user-dropdown-item">
                            <i class="fas fa-building"></i>
                            ملف الشركة
                        </a>
                        <a href="#" class="user-dropdown-item">
                            <i class="fas fa-plus"></i>
                            نشر وظيفة
                        </a>
                    `}
                    <a href="#" class="user-dropdown-item" onclick="logoutUser()">
                        <i class="fas fa-sign-out-alt"></i>
                        تسجيل الخروج
                    </a>
                </div>
            </div>
        `;
    }
}

function toggleUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.classList.toggle('show');
}

// إغلاق القائمة المنسدلة عند النقر خارجها
document.addEventListener('click', function(event) {
    const dropdown = document.getElementById('userDropdown');
    const userMenu = document.querySelector('.user-menu');
    
    if (dropdown && dropdown.classList.contains('show') && 
        !dropdown.contains(event.target) && 
        !userMenu.contains(event.target)) {
        dropdown.classList.remove('show');
    }
});

// ===== نظام التسجيل =====
function registerJobSeeker() {
    const name = document.getElementById('jobseekerName').value;
    const email = document.getElementById('jobseekerEmail').value;
    const password = document.getElementById('jobseekerPassword').value;
    const confirmPassword = document.getElementById('jobseekerConfirmPassword').value;
    const phone = document.getElementById('jobseekerPhone').value;
    const field = document.getElementById('jobseekerField').value;
    const city = document.getElementById('jobseekerCity').value;
    const education = document.getElementById('jobseekerEducation').value;
    
    // التحقق من البيانات
    if (!name || !email || !password || !confirmPassword || !phone) {
        showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
        return false;
    }
    
    if (!validateEmail(email)) {
        showNotification('البريد الإلكتروني غير صالح', 'error');
        return false;
    }
    
    if (password !== confirmPassword) {
        showNotification('كلمتا المرور غير متطابقتين', 'error');
        return false;
    }
    
    // التحقق من عدم وجود مستخدم بنفس البريد
    if (db.getUserByEmail(email)) {
        showNotification('هذا البريد الإلكتروني مسجل بالفعل', 'error');
        return false;
    }
    
    // إنشاء المستخدم
    const user = {
        name: name,
        email: email,
        password: password,
        phone: phone,
        field: field,
        city: city,
        education: education,
        type: 'jobseeker',
        createdAt: new Date().toISOString()
    };
    
    // حفظ المستخدم
    const savedUser = db.saveUser(user);
    
    // تسجيل الدخول تلقائياً
    currentUser = savedUser;
    localStorage.setItem('takween_current_user', JSON.stringify(savedUser));
    
    // إغلاق المودال وإظهار رسالة النجاح
    closeModal('registerModal');
    showNotification('مبروك! تم إنشاء حسابك بنجاح. يمكنك الآن البحث والتقديم على الوظائف مجاناً.', 'success');
    
    // تحديث الواجهة
    updateUserInterface();
    
    return false;
}

function registerCompany() {
    const name = document.getElementById('companyName').value;
    const email = document.getElementById('companyEmail').value;
    const password = document.getElementById('companyPassword').value;
    const confirmPassword = document.getElementById('companyConfirmPassword').value;
    const phone = document.getElementById('companyPhone').value;
    const field = document.getElementById('companyField').value;
    const size = document.getElementById('companySize').value;
    const city = document.getElementById('companyCity').value;
    const website = document.getElementById('companyWebsite').value;
    const description = document.getElementById('companyDescription').value;
    
    // التحقق من البيانات
    if (!name || !email || !password || !confirmPassword || !phone || !field) {
        showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
        return false;
    }
    
    if (!validateEmail(email)) {
        showNotification('البريد الإلكتروني غير صالح', 'error');
        return false;
    }
    
    if (password !== confirmPassword) {
        showNotification('كلمتا المرور غير متطابقتين', 'error');
        return false;
    }
    
    // إنشاء الشركة
    const company = {
        name: name,
        email: email,
        password: password,
        phone: phone,
        field: field,
        size: size,
        city: city,
        website: website,
        description: description,
        type: 'company',
        createdAt: new Date().toISOString()
    };
    
    // حفظ الشركة
    const savedCompany = db.saveCompany(company);
    
    // تسجيل الدخول تلقائياً
    currentUser = savedCompany;
    localStorage.setItem('takween_current_user', JSON.stringify(savedCompany));
    
    // إغلاق المودال وإظهار رسالة النجاح
    closeModal('registerModal');
    showNotification('تم تسجيل شركتك بنجاح! ستصلك رسالة تأكيد قريباً.', 'success');
    
    // تحديث الواجهة
    updateUserInterface();
    
    return false;
}

function loginUser() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showNotification('يرجى إدخال البريد الإلكتروني وكلمة المرور', 'error');
        return false;
    }
    
    // البحث عن المستخدم في قاعدة بيانات الباحثين
    let user = db.getUsers().find(u => u.email === email && u.password === password);
    
    // إذا لم يوجد، البحث في قاعدة بيانات الشركات
    if (!user) {
        user = db.getCompanies().find(c => c.email === email && c.password === password);
    }
    
    if (user) {
        currentUser = user;
        localStorage.setItem('takween_current_user', JSON.stringify(user));
        
        closeModal('loginModal');
        showNotification('تم تسجيل الدخول بنجاح!', 'success');
        
        updateUserInterface();
        
        // توجيه إلى لوحة التحكم المناسبة
        setTimeout(() => {
            if (user.type === 'jobseeker') {
                window.location.href = 'user-dashboard.html';
            } else if (user.type === 'company') {
                window.location.href = 'company-dashboard.html';
            }
        }, 1500);
    } else {
        showNotification('البريد الإلكتروني أو كلمة المرور غير صحيحة', 'error');
    }
    
    return false;
}

function logoutUser() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        currentUser = null;
        localStorage.removeItem('takween_current_user');
        
        showNotification('تم تسجيل الخروج بنجاح', 'success');
        
        // إعادة تحميل الصفحة
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }
}

// ===== نظام المشرفين =====
function showAdminLoginModal() {
    document.getElementById('adminLoginModal').classList.add('active');
}

function loginAdmin() {
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    const securityCode = document.getElementById('adminSecurityCode').value;
    
    // بيانات المشرفين الافتراضية
    const admins = [
        {
            username: 'admin_takween',
            password: 'Takween@2023',
            securityCode: 'SY-ADMIN-2023',
            name: 'أحمد المشرف',
            role: 'super_admin'
        },
        {
            username: 'moderator',
            password: 'Mod123',
            securityCode: 'MOD-2023',
            name: 'محمد المشرف',
            role: 'moderator'
        }
    ];
    
    const admin = admins.find(a => 
        a.username === username && 
        a.password === password && 
        a.securityCode === securityCode
    );
    
    if (admin) {
        currentAdmin = {
            ...admin,
            loginTime: new Date().toISOString(),
            sessionId: 'admin_' + Date.now()
        };
        
        localStorage.setItem('takween_admin_session', JSON.stringify(currentAdmin));
        
        closeModal('adminLoginModal');
        showNotification('تم تسجيل الدخول بنجاح كمسؤول', 'success');
        
        // توجيه إلى لوحة تحكم المشرفين
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 1500);
    } else {
        showNotification('بيانات الدخول غير صحيحة', 'error');
    }
    
    return false;
}

// ===== وظائف مساعدة =====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (minutes < 60) {
        return `منذ ${minutes} دقيقة`;
    } else if (hours < 24) {
        return `منذ ${hours} ساعة`;
    } else if (days < 7) {
        return `منذ ${days} يوم`;
    } else {
        return date.toLocaleDateString('ar-EG');
    }
}

function showNotification(message, type = 'info') {
    const container = document.getElementById('notificationsContainer') || document.body;
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-icon">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
        </div>
        <div>${message}</div>
        <button onclick="this.parentElement.remove()" style="margin-right: auto; background: none; border: none; cursor: pointer;">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(notification);
    
    // إزالة الإشعار تلقائياً بعد 5 ثواني
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.add('hiding');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function showRegisterModal() {
    document.getElementById('registerModal').classList.add('active');
}

function showCompanyRegisterModal() {
    showRegisterModal();
    switchRegisterTab('company');
}

function showLoginModal() {
    document.getElementById('loginModal').classList.add('active');
}

function switchRegisterTab(tab) {
    const tabs = document.querySelectorAll('.form-tab');
    const forms = ['jobseekerForm', 'companyForm'];
    
    tabs.forEach(t => t.classList.remove('active'));
    forms.forEach(f => document.getElementById(f).style.display = 'none');
    
    const activeTab = document.querySelector(`.form-tab[onclick*="${tab}"]`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    document.getElementById(tab + 'Form').style.display = 'block';
}

function applyForJob(jobId) {
    if (!currentUser) {
        showNotification('يرجى تسجيل الدخول أولاً', 'warning');
        showLoginModal();
        return;
    }
    
    const applications = JSON.parse(localStorage.getItem('takween_applications') || '[]');
    const job = db.getJobs().find(j => j.id === jobId);
    
    if (!job) {
        showNotification('الوظيفة غير موجودة', 'error');
        return;
    }
    
    // التحقق من عدم تقديم الطلب سابقاً
    const existingApplication = applications.find(app => 
        app.jobId === jobId && app.userId === currentUser.id
    );
    
    if (existingApplication) {
        showNotification('لقد تقدمت لهذه الوظيفة مسبقاً', 'warning');
        return;
    }
    
    const application = {
        id: Date.now(),
        jobId: jobId,
        userId: currentUser.id,
        userName: currentUser.name,
        userEmail: currentUser.email,
        jobTitle: job.title,
        company: job.company,
        status: 'pending',
        appliedAt: new Date().toISOString()
    };
    
    applications.push(application);
    localStorage.setItem('takween_applications', JSON.stringify(applications));
    
    showNotification('تم تقديم طلبك بنجاح! ستصلك رسالة عند تحديث حالة الطلب', 'success');
}

function enrollInTraining(trainingIndex) {
    if (!currentUser) {
        showNotification('يرجى تسجيل الدخول أولاً', 'warning');
        showLoginModal();
        return;
    }
    
    const trainings = db.getTrainings();
    const training = trainings[trainingIndex];
    
    if (!training) {
        showNotification('الدورة غير موجودة', 'error');
        return;
    }
    
    if (training.enrolled >= training.seats) {
        showNotification('عفواً، لا توجد مقاعد متاحة', 'error');
        return;
    }
    
    training.enrolled++;
    localStorage.setItem('takween_trainings', JSON.stringify(trainings));
    
    showNotification('تم تسجيلك في الدورة بنجاح!', 'success');
    
    // تحديث عرض الدورات
    loadTrainings();
}

function searchJobs() {
    const query = document.getElementById('searchQuery').value.toLowerCase();
    const location = document.getElementById('searchLocation').value;
    const field = document.getElementById('searchField').value;
    
    const jobs = db.getJobs();
    let filteredJobs = jobs;
    
    if (query) {
        filteredJobs = filteredJobs.filter(job => 
            job.title.toLowerCase().includes(query) || 
            job.description.toLowerCase().includes(query) ||
            job.company.toLowerCase().includes(query)
        );
    }
    
    if (location) {
        filteredJobs = filteredJobs.filter(job => 
            location === 'remote' ? job.remote : job.location === location
        );
    }
    
    if (field) {
        filteredJobs = filteredJobs.filter(job => job.field === field);
    }
    
    // عرض النتائج
    const container = document.getElementById('jobsContainer');
    if (container) {
        container.innerHTML = '';
        
        if (filteredJobs.length === 0) {
            container.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                    <i class="fas fa-search" style="font-size: 48px; color: var(--gray); margin-bottom: 20px;"></i>
                    <h3>لم يتم العثور على نتائج</h3>
                    <p style="color: var(--gray);">جرب استخدام كلمات بحث أخرى أو فلترة مختلفة</p>
                </div>
            `;
        } else {
            filteredJobs.forEach(job => {
                const jobCard = createJobCard(job);
                container.appendChild(jobCard);
            });
        }
    }
    
    showNotification(`تم العثور على ${filteredJobs.length} وظيفة`, 'info');
    
    return false;
}

function loadMoreJobs() {
    const jobs = db.getJobs();
    const container = document.getElementById('jobsContainer');
    
    if (!container) return;
    
    const currentCount = container.children.length;
    const nextJobs = jobs.slice(currentCount, currentCount + 4);
    
    nextJobs.forEach(job => {
        const jobCard = createJobCard(job);
        container.appendChild(jobCard);
    });
    
    if (currentCount + 4 >= jobs.length) {
        showNotification('تم عرض جميع الوظائف المتاحة', 'info');
    } else {
        showNotification('تم تحميل المزيد من الوظائف', 'success');
    }
}

function selectPlan(plan) {
    if (!currentUser) {
        showNotification('يرجى تسجيل الدخول أولاً', 'warning');
        showLoginModal();
        return;
    }
    
    const plans = {
        free: 'المجانية',
        basic: 'الأساسية',
        premium: 'المتميزة'
    };
    
    showNotification(`تم اختيار باقة ${plans[plan]} بنجاح!`, 'success');
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        window.scrollTo({
            top: section.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

function toggleMobileMenu() {
    const mobileNav = document.getElementById('mobileNav');
    const overlay = document.getElementById('overlay');
    
    mobileNav.classList.toggle('active');
    overlay.classList.toggle('active');
}

function setupEventListeners() {
    // إغلاق المودالات عند النقر خارجها
    document.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal.active');
        modals.forEach(modal => {
            if (!modal.contains(event.target) && !event.target.closest('[onclick*="show"]')) {
                modal.classList.remove('active');
            }
        });
    });
    
    // إغلاق المودال بالزر ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const modals = document.querySelectorAll('.modal.active');
            modals.forEach(modal => modal.classList.remove('active'));
        }
    });
    
    // تحديث الصفحة عند تغيير حجم النافذة
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992) {
            const mobileNav = document.getElementById('mobileNav');
            const overlay = document.getElementById('overlay');
            
            if (mobileNav) mobileNav.classList.remove('active');
            if (overlay) overlay.classList.remove('active');
        }
    });
}