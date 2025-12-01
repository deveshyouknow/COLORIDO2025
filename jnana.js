// Mobile menu toggle
document.getElementById('mobileMenuBtn').addEventListener('click', function() {
    document.getElementById('mainNav').classList.toggle('show');
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            document.getElementById('mainNav').classList.remove('show');
        }
    });
});

// Form submission
const registrationForm = document.getElementById('registrationForm');
if (registrationForm) {
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const firstName = document.getElementById('firstName').value;
        const event = document.getElementById('event').options[document.getElementById('event').selectedIndex].text;
        
        // Show success message
        alert(`Thank you ${firstName}! You have successfully registered for ${event}. We'll contact you soon with further details.`);
        
        // Reset form
        this.reset();
    });
}

// Event details data
const eventDetails = {
    yuktikaran: {
        title: "Yuktikaran - Logical Reasoning Challenge",
        content: `
            <p><strong>Description:</strong> Yuktikaran is a tech-driven event where creativity meets logic. Participants transform raw ideas into real, working solutions using code. Whether it’s building smart algorithms, crafting innovative applications, or solving real-world problems through programming, Yuktikaran empowers you to think, create, and implement. It’s the perfect blend of innovation, problem-solving, and hands-on coding excellence.</p>
            <p><strong>Rules:</strong></p>
            <ul>
                <li>Participants can compete individually or in teams of 2</li>
                <li>No external resources allowed during the competition</li>
                <li>All answers must be submitted within the time limit</li>
                <li>Judges' decisions will be final</li>
            </ul>
            <p><strong>Judging Criteria:</strong></p>
            <ul>
                <li>Accuracy of solutions (40%)</li>
                <li>Innovation in approach (30%)</li>
                <li>Time efficiency (30%)</li>
            </ul>
            <p><strong>Prizes:</strong> Winners will receive cash prizes worth ₹10,000 and certificates</p>
        `
    },
    prahelika: {
        title: "Prahelika - Riddle & Quiz Event",
        content: `
            <p><strong>Description:</strong> Prahelika is an engaging high-IQ challenge designed to push your analytical thinking and mental agility. Participants face a variety of puzzles, logical riddles, and intelligence-based tasks that test reasoning speed, accuracy, and presence of mind. A perfect event for sharp thinkers and puzzle lovers.</p>
            <p><strong>Rules:</strong></p>
            <ul>
                <li>Teams of 2-3 participants</li>
                <li>Multiple rounds with increasing difficulty</li>
                <li>No electronic devices allowed</li>
                <li>Points will be awarded for correct answers</li>
            </ul>
            <p><strong>Judging Criteria:</strong></p>
            <ul>
                <li>Correct answers (60%)</li>
                <li>Speed of response (20%)</li>
                <li>Creative interpretation (20%)</li>
            </ul>
            <p><strong>Prizes:</strong> Winners will receive cash prizes worth ₹8,000 and certificates</p>
        `
    },
    sanketagopana: {
        title: "Sanketa - Signal Interpretation Challenge",
        content: `
            <p><strong>Description:</strong> Sanketa Gopana is a unique code-concealment event that tests your ability to interpret obscured logic, decode encrypted patterns, and reveal hidden solutions. Participants must analyze cleverly disguised code structures and unravel the underlying functionality using sharp reasoning and technical skill. Perfect for those who love cryptic challenges and deep problem-solving.</p>
            <p><strong>Rules:</strong></p>
            <ul>
                <li>Individuals or teams of 2</li>
                <li>Multiple challenges with different encryption methods</li>
                <li>Tools will be provided for certain tasks</li>
                <li>Time-bound challenges</li>
            </ul>
            <p><strong>Judging Criteria:</strong></p>
            <ul>
                <li>Accuracy of decoding (50%)</li>
                <li>Completion time (30%)</li>
                <li>Methodology and explanation (20%)</li>
            </ul>
            <p><strong>Prizes:</strong> Winners will receive cash prizes worth ₹9,000 and certificates</p>
        `
    },
    
    samvada: {
        title: "Samvada - Tech Debate Platform",
        content: `
            <p><strong>Description:</strong> Samvada is an interactive dialogue event that focuses on communication, clarity of thought, and expressive skills. Participants engage in thoughtful discussions, exchanging perspectives while demonstrating confidence, articulation, and presence of mind. Perfect for those who enjoy meaningful conversations and impactful communication.</p>
            <p><strong>Rules:</strong></p>
            <ul>
                <li>Teams of 2 participants</li>
                <li>Preliminary and final rounds</li>
                <li>Topics announced on the spot</li>
                <li>Respectful discourse required</li>
            </ul>
            <p><strong>Judging Criteria:</strong></p>
            <ul>
                <li>Content and argument strength (40%)</li>
                <li>Presentation and communication (30%)</li>
                <li>Rebuttal skills (20%)</li>
                <li>Team coordination (10%)</li>
            </ul>
            <p><strong>Prizes:</strong> Winners will receive cash prizes worth ₹7,000 and certificates</p>
        `
    }
};

// Modal functions
function openModal(eventId) {
    const modal = document.getElementById('eventModal');
    const event = eventDetails[eventId];
    
    if (event) {
        document.getElementById('modalEventTitle').textContent = event.title;
        document.getElementById('modalEventContent').innerHTML = event.content;
        modal.style.display = 'flex';
    }
}

function closeModal() {
    document.getElementById('eventModal').style.display = 'none';
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('eventModal');
    if (e.target === modal) {
        closeModal();
    }
});

// Add active class to navigation based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});