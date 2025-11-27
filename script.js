const systemData = {
    directors: [{ username: 'login', password: 'parol', school: 'Test Maktab' }],
    teachers: [],
    students: [],
    classes: [],
    classTeachers: {},
    classStudents: {},
    studentCoins: {}
};

let currentUser = null;
let currentClass = null;

document.getElementById('loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Check admin
    if (username === 'ToHa_012' && password === 'tox1c___') {
        currentUser = { role: 'admin', username: username };
        document.getElementById('loginScreen').classList.remove('active');
        document.getElementById('adminPanel').style.display = 'block';
        document.getElementById('adminPanel').classList.add('active');
        showAdminDashboard();
        return;
    }
    
    const director = systemData.directors.find(d => d.username === username && d.password === password);
    if (director) {
        currentUser = { role: 'director', username: username, school: director.school };
        document.getElementById('loginScreen').classList.remove('active');
        document.getElementById('directorPanel').classList.add('active');
        showDashboard();
        return;
    }
    const teacher = systemData.teachers.find(t => t.login === username && t.password === password);
    if (teacher) {
        currentUser = { role: 'teacher', username: username, teacherId: teacher.id, teacherName: teacher.name };
        document.getElementById('loginScreen').classList.remove('active');
        document.getElementById('teacherPanel').classList.add('active');
        showTeacherDashboard();
        return;
    }
    document.getElementById('loginError').textContent = 'Login yoki parol noto\'g\'ri!';
});

function togglePasswordVisibility() {
    const input = document.getElementById('password');
    const button = document.querySelector('.toggle-password');
    if (input.type === 'password') {
        input.type = 'text';
        button.textContent = '👁️‍🗨️';
    } else {
        input.type = 'password';
        button.textContent = '👁️';
    }
}

// Toggle forms
function toggleAddTeacherForm() { document.getElementById('addTeacherForm').classList.toggle('hidden'); }
function toggleAddStudentForm() { document.getElementById('addStudentForm').classList.toggle('hidden'); }
function toggleAddTeacherToClassForm() { document.getElementById('addTeacherToClassForm').classList.toggle('hidden'); }
document.getElementById('teacherForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const login = document.getElementById('teacherLogin').value;
    const password = document.getElementById('teacherPassword').value;
    if (systemData.teachers.some(t => t.login === login && t.password === password)) {
        alert('Bunday login/parol mavjud!');
        return;
    }
    systemData.teachers.push({
        id: Date.now(),
        name: document.getElementById('teacherName').value,
        surname: document.getElementById('teacherSurname').value,
        father: document.getElementById('teacherFather').value,
        subject: document.getElementById('subject').value,
        login: login,
        password: password
    });
    updateTeachersTable();
    toggleAddTeacherForm();
    this.reset();
    updateDirectorDashboard();
});

// Class form
document.getElementById('classForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const className = document.getElementById('className').value;
    const newClass = {
        id: Date.now(),
        name: className,
        school: currentUser?.school || 'Test Maktab'
    };
    systemData.classes.push(newClass);
    systemData.classTeachers[newClass.id] = [];
    systemData.classStudents[newClass.id] = [];
    document.getElementById('classForm').reset();
    updateClassesGrid();
    updateDirectorDashboard();
});

// Student form
document.getElementById('studentForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const student = {
        id: Date.now(),
        name: document.getElementById('studentName').value,
        surname: document.getElementById('studentSurname').value,
        father: document.getElementById('studentFather').value,
        classId: currentClass
    };
    systemData.students.push(student);
    if (!systemData.classStudents[currentClass]) systemData.classStudents[currentClass] = [];
    systemData.classStudents[currentClass].push(student.id);
    systemData.studentCoins[student.id] = 0;
    updateClassStudentsTable();
    updateStudentsTable();
    toggleAddStudentForm();
    this.reset();
    updateDirectorDashboard();
});

// Teacher to class form
document.getElementById('teacherToClassForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const teacher = systemData.teachers.find(t => 
        t.login === document.getElementById('classTeacherLogin').value && 
        t.password === document.getElementById('classTeacherPassword').value
    );
    if (!teacher) { alert('O\'qituvchi topilmadi!'); return; }
    if (!systemData.classTeachers[currentClass]) systemData.classTeachers[currentClass] = [];
    if (!systemData.classTeachers[currentClass].find(t => t.id === teacher.id)) {
        systemData.classTeachers[currentClass].push({
            id: teacher.id, name: teacher.name, surname: teacher.surname,
            father: teacher.father, subject: teacher.subject
        });
    }
    updateClassTeachersTable();
    toggleAddTeacherToClassForm();
    this.reset();
});

// Add director form
document.getElementById('addDirectorForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const schoolName = document.getElementById('schoolName').value;
    const directorLogin = document.getElementById('directorLogin').value;
    const directorPassword = document.getElementById('directorPassword').value;
    if (systemData.directors.some(d => d.username === directorLogin && d.password === directorPassword)) {
        alert('Bunday login/parol mavjud!');
        return;
    }
    systemData.directors.push({ username: directorLogin, password: directorPassword, school: schoolName });
    alert(`Direktor muvaffaqiyatli qo'shildi!`);
    this.reset();
});

// Navigation functions
function showDashboard() {
    updateActiveNav(0, 'directorPanel');
    updateDirectorDashboard();
}

function showTeachers() {
    updateActiveNav(1, 'directorPanel');
    updateTeachersTable();
}

function showStudents() {
    updateActiveNav(2, 'directorPanel');
    updateStudentsTable();
}

function showClasses() {
    updateActiveNav(3, 'directorPanel');
    updateClassesGrid();
}

function showAdminDashboard() {
    updateActiveNav(0, 'adminPanel');
}

function showTeacherDashboard() {
    updateActiveNav(0, 'teacherPanel');
    updateTeacherDashboard();
}

function showTeacherClasses() {
    updateActiveNav(1, 'teacherPanel');
    updateTeacherClassesGrid();
}

function showAllClasses() {
    updateActiveNav(1, 'adminPanel');
    updateAllClassesTable();
}

function showAllDirectors() {
    updateActiveNav(2, 'adminPanel');
    updateAllDirectorsTable();
}

function showAddDirector() {
    updateActiveNav(3, 'adminPanel');
}

function showAdminSchools() {
    updateActiveNav(4, 'adminPanel');
    updateSchoolSelect();
}

function updateActiveNav(index, panelId) {
    const navBtns = document.querySelectorAll(`#${panelId} .nav-btn`);
    const sections = document.querySelectorAll(`#${panelId} .content-section`);
    navBtns.forEach((btn, i) => btn.classList.toggle('active', i === index));
    sections.forEach((sec, i) => sec.classList.toggle('active', i === index));
}

function openClassPage(classId) {
    currentClass = classId;
    const cls = systemData.classes.find(c => c.id === classId);
    document.getElementById('classPageTitle').textContent = `${cls.name} Sinf Paneli`;
    document.getElementById('classOverviewTitle').textContent = `${cls.name} - Sinf ma'lumotlari`;
    
    // Faqat direktir uchun formalarni koʻrsatamiz
    const btnAddStudent = document.getElementById('btnAddStudent');
    const btnAddTeacher = document.getElementById('btnAddTeacher');
    if (currentUser?.role === 'director') {
        btnAddStudent.style.display = 'inline-block';
        btnAddTeacher.style.display = 'inline-block';
    } else {
        btnAddStudent.style.display = 'none';
        btnAddTeacher.style.display = 'none';
    }
    
    document.getElementById('directorPanel').classList.remove('active');
    document.getElementById('classPage').classList.add('active');
    updateClassStudentsTable();
    updateClassTeachersTable();
}

function openTeacherClassPage(classId) {
    currentClass = classId;
    const cls = systemData.classes.find(c => c.id === classId);
    document.getElementById('classPageTitle').textContent = `${cls.name} Sinf Paneli`;
    document.getElementById('classOverviewTitle').textContent = `${cls.name} - Sinf ma'lumotlari`;
    
    // O'qituvchi uchun formalarni yashiramiz
    document.getElementById('btnAddStudent').style.display = 'none';
    document.getElementById('btnAddTeacher').style.display = 'none';
    
    document.getElementById('teacherPanel').classList.remove('active');
    document.getElementById('classPage').classList.add('active');
    updateClassStudentsTable();
    updateClassTeachersTable();
}

function goBackToDirector() {
    currentClass = null;
    document.getElementById('classPage').classList.remove('active');
    if (currentUser?.role === 'teacher') {
        document.getElementById('teacherPanel').classList.add('active');
        showTeacherDashboard();
    } else if (currentUser?.role === 'admin') {
        document.getElementById('adminPanel').classList.add('active');
        showAllClasses();
    } else {
        document.getElementById('directorPanel').classList.add('active');
        showDashboard();
    }
}

function openAdminClassPage(classId) {
    currentClass = classId;
    const cls = systemData.classes.find(c => c.id === classId);
    document.getElementById('classPageTitle').textContent = `${cls.name} Sinf Paneli`;
    document.getElementById('classOverviewTitle').textContent = `${cls.name} - Sinf ma'lumotlari (Maktab: ${cls.school})`;
    
    // Admin uchun formalarni yashiramiz
    document.getElementById('btnAddStudent').style.display = 'none';
    document.getElementById('btnAddTeacher').style.display = 'none';
    
    document.getElementById('adminPanel').classList.remove('active');
    document.getElementById('classPage').classList.add('active');
    updateClassStudentsTable();
    updateClassTeachersTable();
}

function logout() {
    currentUser = null;
    currentClass = null;
    document.getElementById('loginForm').reset();
    document.getElementById('loginError').textContent = '';
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('loginScreen').classList.add('active');
}

// Update functions
function updateDirectorDashboard() {
    const userClasses = systemData.classes.filter(c => c.school === (currentUser?.school || 'Test Maktab'));
    const classIds = userClasses.map(c => c.id);
    const userStudents = systemData.students.filter(s => classIds.includes(s.classId));
    document.getElementById('teacherCount').textContent = systemData.teachers.length;
    document.getElementById('studentCount').textContent = userStudents.length;
    document.getElementById('classCount').textContent = userClasses.length;
}

function updateTeacherDashboard() {
    const teacherClasses = systemData.classes.filter(c => 
        systemData.classTeachers[c.id]?.some(t => t.id === currentUser?.teacherId)
    );
    let totalStudents = 0;
    teacherClasses.forEach(cls => {
        totalStudents += (systemData.classStudents[cls.id] || []).length;
    });
    document.getElementById('teacherGreeting').textContent = `Xush kelibsiz, ${currentUser?.teacherName}!`;
    document.getElementById('teacherClassCount').textContent = teacherClasses.length;
    document.getElementById('teacherStudentCount').textContent = totalStudents;
    document.getElementById('teacherReadyCount').textContent = teacherClasses.length;
}

function updateTeacherClassesGrid() {
    const grid = document.getElementById('teacherClassesGrid');
    const noMessage = document.getElementById('teacherNoClassesMessage');
    grid.innerHTML = '';
    
    const teacherClasses = systemData.classes.filter(c => 
        systemData.classTeachers[c.id]?.some(t => t.id === currentUser?.teacherId)
    );
    
    if (teacherClasses.length === 0) {
        noMessage.style.display = 'block';
    } else {
        noMessage.style.display = 'none';
        teacherClasses.forEach(cls => {
            const count = (systemData.classStudents[cls.id] || []).length;
            grid.innerHTML += `<div class="class-card" onclick="openTeacherClassPage(${cls.id})"><h3>${cls.name}</h3><p>O'quvchilar: ${count}</p></div>`;
        });
    }
}

function updateTeachersTable() {
    const tbody = document.getElementById('teachersTableBody');
    tbody.innerHTML = '';
    systemData.teachers.forEach((t, i) => {
        tbody.innerHTML += `<tr><td>${i + 1}</td><td>${t.name} ${t.surname} ${t.father}</td><td>${t.subject}</td><td><code>${t.login}</code></td><td><code>${t.password}</code></td><td><button class="btn btn-danger" onclick="deleteTeacher(${t.id})">O'chirish</button></td></tr>`;
    });
}

function updateStudentsTable() {
    const tbody = document.getElementById('studentsTableBody');
    tbody.innerHTML = '';
    systemData.students.forEach((s, i) => {
        const cls = systemData.classes.find(c => c.id === s.classId);
        tbody.innerHTML += `<tr><td>${i + 1}</td><td>${s.name} ${s.surname} ${s.father}</td><td>${cls?.name || 'N/A'}</td><td><button class="btn btn-danger" onclick="deleteStudent(${s.id})">O'chirish</button></td></tr>`;
    });
}

function updateClassesGrid() {
    const grid = document.getElementById('classesGrid');
    const noMessage = document.getElementById('noClassesMessage');
    grid.innerHTML = '';
    const userClasses = systemData.classes.filter(c => c.school === (currentUser?.school || 'Test Maktab'));
    
    if (userClasses.length === 0) {
        if (noMessage) noMessage.style.display = 'block';
    } else {
        if (noMessage) noMessage.style.display = 'none';
        userClasses.forEach(cls => {
            const count = (systemData.classStudents[cls.id] || []).length;
            grid.innerHTML += `<div class="class-card" onclick="openClassPage(${cls.id})"><h3>${cls.name}</h3><p>O'quvchilar: ${count}</p></div>`;
        });
    }
}

function updateClassStudentsTable() {
    const tbody = document.getElementById('classStudentsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    const studentIds = systemData.classStudents[currentClass] || [];
    const students = systemData.students.filter(s => studentIds.includes(s.id));
    students.forEach((s, i) => {
        const coins = systemData.studentCoins[s.id] || 0;
        // Faqat direktir o'chira oladi
        const deleteBtn = currentUser?.role === 'director' ? `<button class="btn btn-danger" onclick="deleteStudent(${s.id})">O'chirish</button>` : '';
        tbody.innerHTML += `<tr><td>${i + 1}</td><td>${s.name} ${s.surname} ${s.father}</td><td><div class="coin-controls"><button class="btn btn-danger" onclick="changeCoin(${s.id}, -1)">−1</button><span class="coin-display">💰 ${coins}</span><button class="btn btn-success" style="width: auto; padding: 8px 15px;" onclick="changeCoin(${s.id}, 1)">+1</button></div></td><td>${deleteBtn}</td></tr>`;
    });
}

function updateClassTeachersTable() {
    const tbody = document.getElementById('classTeachersTableBody');
    tbody.innerHTML = '';
    const teachers = systemData.classTeachers[currentClass] || [];
    teachers.forEach((t, i) => {
        // Faqat direktir o'chira oladi
        const deleteBtn = currentUser?.role === 'director' ? `<button class="btn btn-danger" onclick="removeTeacherFromClass(${t.id})">O'chirish</button>` : '';
        tbody.innerHTML += `<tr><td>${i + 1}</td><td>${t.name} ${t.surname} ${t.father}</td><td>${t.subject}</td><td>${deleteBtn}</td></tr>`;
    });
}

function updateAllClassesTable() {
    const tbody = document.getElementById('allClassesTableBody');
    tbody.innerHTML = '';
    systemData.classes.forEach((c, i) => {
        const count = (systemData.classStudents[c.id] || []).length;
        tbody.innerHTML += `<tr><td>${i + 1}</td><td>${c.name}</td><td>${c.school}</td><td>${count}</td><td><button class="btn btn-info" style="width: auto; padding: 8px 15px;" onclick="openAdminClassPage(${c.id})">Ko'rish</button></td></tr>`;
    });
}

function updateAllDirectorsTable() {
    const tbody = document.getElementById('allDirectorsTableBody');
    tbody.innerHTML = '';
    systemData.directors.forEach((d, i) => {
        tbody.innerHTML += `<tr><td>${i + 1}</td><td>${d.school}</td><td><code>${d.username}</code></td><td><code>${d.password}</code></td><td><button class="btn btn-warning" style="width: auto; padding: 8px 15px;" onclick="editDirector(${i})">O'zgartirish</button><button class="btn btn-danger" onclick="deleteDirector(${i})">O'chirish</button></td></tr>`;
    });
}

// Delete and modify functions
function deleteTeacher(id) {
    systemData.teachers = systemData.teachers.filter(t => t.id !== id);
    updateTeachersTable();
    updateDirectorDashboard();
}function deleteStudent(id) {
    systemData.students = systemData.students.filter(s => s.id !== id);
    delete systemData.studentCoins[id];
    updateClassStudentsTable();
    updateStudentsTable();
    if (currentUser?.role === 'director') {
        updateDirectorDashboard();
    } else if (currentUser?.role === 'teacher') {
        updateTeacherDashboard();
    }
}

function changeCoin(id, amount) {
    if (!systemData.studentCoins[id]) systemData.studentCoins[id] = 0;
    systemData.studentCoins[id] = Math.max(0, systemData.studentCoins[id] + amount);
    updateClassStudentsTable();
}

function removeTeacherFromClass(id) {
    systemData.classTeachers[currentClass] = systemData.classTeachers[currentClass].filter(t => t.id !== id);
    updateClassTeachersTable();
}

function deleteDirector(index) {
    if (confirm('Bu direktorni o\'chiramoqchi ekanini tasdiqlamoqmi?')) {
        systemData.directors.splice(index, 1);
        updateAllDirectorsTable();
    }
}

function editDirector(index) {
    const director = systemData.directors[index];
    const newPassword = prompt(`Direktor paroli o'zgartirish:\nMaktab: ${director.school}\nLogin: ${director.username}\nYangi parol:`, director.password);
    if (newPassword !== null && newPassword.trim() !== '') {
        director.password = newPassword;
        updateAllDirectorsTable();
        alert('Parol muvaffaqiyatli o\'zgartirildi!');
    }
}

function updateSchoolSelect() {
    const select = document.getElementById('schoolSelect');
    const schools = [...new Set(systemData.classes.map(c => c.school))];
    select.innerHTML = '<option value="">-- Maktab tanlamasdan --</option>';
    schools.forEach(school => {
        const option = document.createElement('option');
        option.value = school;
        option.textContent = school;
        select.appendChild(option);
    });
}

function showSelectedSchoolInfo() {
    const school = document.getElementById('schoolSelect').value;
    if (!school) {
        document.getElementById('schoolInfoContainer').style.display = 'none';
        return;
    }
    
    const schoolClasses = systemData.classes.filter(c => c.school === school);
    const classIds = schoolClasses.map(c => c.id);
    const schoolStudents = systemData.students.filter(s => classIds.includes(s.classId));
    
    document.getElementById('selectedSchoolName').textContent = school;
    document.getElementById('schoolClassCount').textContent = schoolClasses.length;
    document.getElementById('schoolTeacherCount').textContent = systemData.teachers.length;
    document.getElementById('schoolStudentCount').textContent = schoolStudents.length;
    
    updateSchoolStudentsTable(schoolStudents);
    document.getElementById('schoolInfoContainer').style.display = 'block';
}

function updateSchoolStudentsTable(students) {
    const tbody = document.getElementById('schoolStudentsTableBody');
    tbody.innerHTML = '';
    students.forEach((s, i) => {
        const coins = systemData.studentCoins[s.id] || 0;
        const cls = systemData.classes.find(c => c.id === s.classId);
        tbody.innerHTML += `<tr><td>${i + 1}</td><td>${s.name} ${s.surname} ${s.father}</td><td>${cls?.name || 'N/A'}</td><td><div class="coin-controls"><button class="btn btn-danger" onclick="changeAdminCoin(${s.id}, -1)">−1</button><span class="coin-display">💰 ${coins}</span><button class="btn btn-success" style="width: auto; padding: 8px 15px;" onclick="changeAdminCoin(${s.id}, 1)">+1</button></div></td><td></td></tr>`;
    });
}

function changeAdminCoin(id, amount) {
    if (!systemData.studentCoins[id]) systemData.studentCoins[id] = 0;
    systemData.studentCoins[id] = Math.max(0, systemData.studentCoins[id] + amount);
    const school = document.getElementById('schoolSelect').value;
    const schoolClasses = systemData.classes.filter(c => c.school === school);
    const classIds = schoolClasses.map(c => c.id);
    const schoolStudents = systemData.students.filter(s => classIds.includes(s.classId));
    updateSchoolStudentsTable(schoolStudents);
}

window.addEventListener('load', () => {
    document.getElementById('loginScreen').classList.add('active');
});
