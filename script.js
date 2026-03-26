// Instructor Data with local images
const instructors = [
    {
        id: 1,
        name: "Rajesh Kumar",
        title: "Senior Full-Stack Developer",
        image: "images/rajesh.jpg",
        expertise: ["React", "Node.js", "MongoDB", "AWS", "TypeScript"],
        category: "web",
        experience: 9,
        students: 1250,
        rating: 4.9,
        online: true,
        featured: true,
        bio: "Former Tech Lead at Amazon with expertise in scalable web applications. Passionate about teaching modern web technologies.",
        skills: [
            { name: "React", level: 95 },
            { name: "Node.js", level: 92 },
            { name: "AWS", level: 88 }
        ]
    },
    {
        id: 2,
        name: "Priya Sharma",
        title: "Lead Data Scientist",
        image: "images/priya.jpg",
        expertise: ["Python", "Machine Learning", "TensorFlow", "SQL", "Big Data"],
        category: "data",
        experience: 7,
        students: 850,
        rating: 4.8,
        online: true,
        featured: false,
        bio: "Ex-Microsoft data scientist specializing in AI/ML solutions. Makes complex concepts easy to understand.",
        skills: [
            { name: "Python", level: 96 },
            { name: "ML/AI", level: 94 },
            { name: "SQL", level: 90 }
        ]
    },
    {
        id: 3,
        name: "Amit Patel",
        title: "Cloud Architect",
        image: "images/amit.jpg",
        expertise: ["AWS", "Docker", "Kubernetes", "CI/CD", "Terraform"],
        category: "cloud",
        experience: 8,
        students: 720,
        rating: 4.7,
        online: false,
        featured: true,
        bio: "Google Cloud certified architect with expertise in cloud infrastructure and DevOps practices.",
        skills: [
            { name: "AWS", level: 93 },
            { name: "Kubernetes", level: 89 },
            { name: "DevOps", level: 91 }
        ]
    },
    {
        id: 4,
        name: "Neha Gupta",
        title: "Mobile App Developer",
        image: "images/neha.jpg",
        expertise: ["React Native", "Flutter", "iOS", "Android", "Firebase"],
        category: "mobile",
        experience: 6,
        students: 680,
        rating: 4.9,
        online: true,
        featured: false,
        bio: "Built 50+ mobile applications for startups. Specializes in cross-platform development.",
        skills: [
            { name: "React Native", level: 94 },
            { name: "Flutter", level: 88 },
            { name: "Firebase", level: 85 }
        ]
    },
    {
        id: 5,
        name: "Sanjay Verma",
        title: "UI/UX Design Lead",
        image: "images/sanjay.jpg",
        expertise: ["Figma", "Adobe XD", "UI Design", "UX Research", "Prototyping"],
        category: "design",
        experience: 8,
        students: 540,
        rating: 4.8,
        online: true,
        featured: false,
        bio: "Former designer at Adobe with expertise in creating intuitive user interfaces and experiences.",
        skills: [
            { name: "UI Design", level: 96 },
            { name: "Figma", level: 98 },
            { name: "UX Research", level: 90 }
        ]
    },
    {
        id: 6,
        name: "Ananya Reddy",
        title: "DevOps Engineer",
        image: "images/ananya.jpg",
        expertise: ["Docker", "Jenkins", "Linux", "Ansible", "Git"],
        category: "cloud",
        experience: 5,
        students: 420,
        rating: 4.6,
        online: false,
        featured: false,
        bio: "Specializes in automation and CI/CD pipelines. Passionate about making development workflows efficient.",
        skills: [
            { name: "Docker", level: 92 },
            { name: "CI/CD", level: 89 },
            { name: "Linux", level: 94 }
        ]
    },
    {
        id: 7,
        name: "Karthik Nair",
        title: "Backend Specialist",
        image: "https://images.unsplash.com/photo-1507591064344-4c6ce005-128?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        expertise: ["Python", "Django", "PostgreSQL", "Redis", "REST APIs"],
        category: "web",
        experience: 7,
        students: 590,
        rating: 4.7,
        online: true,
        featured: false,
        bio: "Expert in building scalable backend systems with Python and Django. Focus on performance optimization.",
        skills: [
            { name: "Python", level: 95 },
            { name: "Django", level: 93 },
            { name: "PostgreSQL", level: 90 }
        ]
    },
    {
        id: 8,
        name: "Meera Joshi",
        title: "Full Stack Developer",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        expertise: ["JavaScript", "React", "Node.js", "GraphQL", "MongoDB"],
        category: "web",
        experience: 6,
        students: 480,
        rating: 4.8,
        online: false,
        featured: true,
        bio: "Full stack developer with expertise in modern JavaScript frameworks. Focus on clean code and best practices.",
        skills: [
            { name: "JavaScript", level: 96 },
            { name: "React", level: 94 },
            { name: "GraphQL", level: 87 }
        ]
    }
];

// DOM Elements
const instructorsGrid = document.getElementById('instructorsGrid');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const filterChips = document.querySelectorAll('.filter-chip');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');
const instructorCount = document.getElementById('instructorCount');
const onlineCount = document.getElementById('onlineCount');
const courseCount = document.getElementById('courseCount');
const availableCount = document.getElementById('availableCount');
const visitorCount = document.getElementById('visitorCount');

// State
let currentFilter = 'all';
let searchQuery = '';
let sortBy = 'rating';
let visibleCount = 6;

// Initialize
function init() {
    displayInstructors();
    setupEventListeners();
    updateStats();
    startLiveUpdates();
}

// Display instructors with filtering and sorting
function displayInstructors() {
    let filtered = instructors.filter(instructor => {
        // Apply category filter
        const matchesCategory = currentFilter === 'all' || instructor.category === currentFilter;
        
        // Apply search filter
        const matchesSearch = !searchQuery || 
            instructor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            instructor.expertise.some(skill => 
                skill.toLowerCase().includes(searchQuery.toLowerCase())
            ) ||
            instructor.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            instructor.bio.toLowerCase().includes(searchQuery.toLowerCase());
        
        return matchesCategory && matchesSearch;
    });
    
    // Sort instructors
    filtered.sort((a, b) => {
        switch(sortBy) {
            case 'rating':
                return b.rating - a.rating;
            case 'experience':
                return b.experience - a.experience;
            case 'students':
                return b.students - a.students;
            case 'name':
                return a.name.localeCompare(b.name);
            default:
                return 0;
        }
    });
    
    // Limit visible instructors
    const visibleInstructors = filtered.slice(0, visibleCount);
    
    // Update count
    instructorCount.textContent = filtered.length;
    
    // Display
    instructorsGrid.innerHTML = '';
    
    if (visibleInstructors.length === 0) {
        instructorsGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <div style="font-size: 4rem; color: var(--primary-color); margin-bottom: 20px;">
                    <i class="fas fa-search"></i>
                </div>
                <h3 style="color: var(--text-dark); margin-bottom: 10px; font-size: 1.5rem;">
                    No instructors found
                </h3>
                <p style="color: var(--text-light); max-width: 500px; margin: 0 auto;">
                    Try adjusting your search criteria or filter options
                </p>
            </div>
        `;
        loadMoreBtn.style.display = 'none';
        return;
    }
    
    visibleInstructors.forEach(instructor => {
        const card = document.createElement('div');
        card.className = `instructor-card ${instructor.featured ? 'featured' : ''}`;
        card.innerHTML = `
            <div class="card-header">
                <img src="${instructor.image}" alt="${instructor.name}" class="profile-image">
                ${instructor.online ? '<span class="online-status"><i class="fas fa-circle"></i> Online</span>' : ''}
                <span class="category-tag">${instructor.category.charAt(0).toUpperCase() + instructor.category.slice(1)}</span>
            </div>
            <div class="card-content">
                <h3 class="instructor-name">${instructor.name}</h3>
                <p class="instructor-title">
                    <i class="fas fa-briefcase"></i> ${instructor.title}
                </p>
                <p class="instructor-bio">${instructor.bio}</p>
                
                <div class="skills-container">
                    <div class="skills-title">
                        <span>Top Skills</span>
                        <span>${instructor.experience}+ years exp</span>
                    </div>
                    ${instructor.skills.map(skill => `
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${skill.level}%"></div>
                        </div>
                    `).join('')}
                    <div class="skills-tags">
                        ${instructor.expertise.slice(0, 4).map(skill => 
                            `<span class="skill-tag">${skill}</span>`
                        ).join('')}
                    </div>
                </div>
            </div>
            <div class="card-footer">
                <div class="stats">
                    <div class="stat-item">
                        <i class="fas fa-star"></i>
                        <span>${instructor.rating}/5</span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-users"></i>
                        <span>${instructor.students}+</span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-chart-line"></i>
                        <span>${instructor.experience}y</span>
                    </div>
                </div>
                <div class="action-buttons">
                    <button class="profile-btn" onclick="viewProfile(${instructor.id})">
                        <i class="fas fa-user"></i> Profile
                    </button>
                    <button class="message-btn" onclick="sendMessage(${instructor.id})">
                        <i class="fas fa-envelope"></i>
                    </button>
                </div>
            </div>
        `;
        instructorsGrid.appendChild(card);
    });
    
    // Show/hide load more button
    loadMoreBtn.style.display = visibleCount < filtered.length ? 'block' : 'none';
}

// Update statistics
function updateStats() {
    const online = instructors.filter(i => i.online).length;
    const available = instructors.filter(i => i.online).length;
    
    onlineCount.textContent = online;
    availableCount.textContent = available;
    courseCount.textContent = instructors.reduce((sum, i) => sum + Math.floor(i.students/20), 0);
    
    // Update visitor count with random increment
    const current = parseInt(visitorCount.textContent);
    visitorCount.textContent = (current + Math.floor(Math.random() * 5)).toLocaleString();
}

// Live updates simulation
function startLiveUpdates() {
    setInterval(() => {
        updateStats();
        
        // Randomly toggle online status
        instructors.forEach(instructor => {
            if (Math.random() > 0.7) {
                instructor.online = !instructor.online;
            }
        });
        
        // Update online instructors count
        const online = instructors.filter(i => i.online).length;
        onlineCount.textContent = online;
    }, 5000);
}

// View instructor profile
function viewProfile(id) {
    const instructor = instructors.find(i => i.id === id);
    if (instructor) {
        const modal = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <h2>${instructor.name}</h2>
                    <p>${instructor.title}</p>
                    <p>${instructor.bio}</p>
                    <button onclick="closeModal()">Close</button>
                </div>
            </div>
        `;
        // In real implementation, show a modal
        alert(`Profile: ${instructor.name}\n\n${instructor.title}\n\n${instructor.bio}\n\nWould open detailed modal with courses, reviews, and contact info.`);
    }
}

// Send message to instructor
function sendMessage(id) {
    const instructor = instructors.find(i => i.id === id);
    if (instructor) {
        alert(`Opening chat with ${instructor.name}...\n\nThis would open a messaging interface in the actual implementation.`);
    }
}

// Setup event listeners
function setupEventListeners() {
    // Search input
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        visibleCount = 6; // Reset to initial count
        displayInstructors();
    });
    
    // Sort select
    sortSelect.addEventListener('change', (e) => {
        sortBy = e.target.value;
        displayInstructors();
    });
    
    // Filter chips
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.getAttribute('data-filter');
            visibleCount = 6; // Reset to initial count
            displayInstructors();
        });
    });
    
    // Load more button
    loadMoreBtn.addEventListener('click', () => {
        visibleCount += 3;
        displayInstructors();
    });
    
    // Theme toggle
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const icon = themeToggle.querySelector('i');
        if (document.body.classList.contains('dark-mode')) {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    });
    
    // Back to top
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', init);