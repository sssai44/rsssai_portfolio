document.addEventListener('DOMContentLoaded', function() {

    // --- PROJECT DATA ---
    const projects = [
        {
            title: "Advanced Audio & Music Copyright Detection",
            description: "A system to classify audio files as copyrighted or non-copyrighted without relying on metadata. It extracts temporal and spatial features using Discrete Wavelet Transforms (DWT) to decompose audio signals into multi-level coefficients, capturing frequency features at different resolutions. This approach reduced processing time by 50% and achieved an 85% accuracy with an optimized RNN model.",
            tech: ["Python", "Tensorflow", "Keras", "DWT", "RNN"]
        },
        {
            title: "Smart Pill Dispenser (Ongoing)",
            description: "An IoT-based healthcare system to automate medication management. It combines prescription recognition using OCR, real-time health monitoring with sensors (temperature, heart rate), and cloud-based communication. The system aims to automate dispensing, monitor vitals, and provide remote tracking via mobile and web apps for patients and doctors.",
            tech: ["IoT", "Arduino/Raspberry Pi", "OCR", "Python", "Cloud", "Sensors"]
        },
        {
            title: "Raft3D - 3D Prints Management",
            description: "A distributed 3D printer management system using the Raft consensus algorithm to ensure fault tolerance and consistent state replication. It features backend REST APIs in Go to manage printers, filaments, and jobs across multiple nodes, with automatic leader election and log replication via Hashicorp/Raft, maintaining 100% uptime during leader crashes.",
            tech: ["Go (Golang)", "Raft Consensus", "REST API", "Distributed Systems", "Hashicorp/Raft"]
        },
        {
            title: "Decentralized IoT System (Ongoing)",
            description: "A decentralized system for IoT devices where data processing is distributed across a network of edge/fog nodes, removing the need for a central server. The architecture focuses on real-time data collection, local processing for security and privacy, and increased reliability by eliminating single points of failure, using protocols like MQTT and libp2p.",
            tech: ["IoT", "Distributed Computing", "Go/Python", "MQTT", "libp2p", "Edge Computing"]
        },
        {
            title: "EmoStream: Concurrent Emoji Broadcast",
            description: "A real-time emoji broadcasting system built on an event-driven architecture. It enables concurrent reactions across 50+ clients with near-zero latency, using FastAPI with WebSockets for bidirectional communication and Redis Pub/Sub for scalable message distribution, handling 1000+ messages per minute.",
            tech: ["Python", "FastAPI", "WebSockets", "Redis", "AsyncIO"]
        },
        {
            title: "Posture Detection using Arduino",
            description: "A version 1 prototype to monitor and detect incorrect posture during extended screen time. It integrates four flex sensors, two pressure sensors, and one infrared sensor to track body movements and seating pressure, achieving 85% accuracy in real-time posture analysis.",
            tech: ["Arduino", "C++", "Sensors", "Hardware Prototyping"]
        }
    ];

    // --- POPULATE PROJECTS ---
    const projectGrid = document.querySelector('.project-grid');
    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description.substring(0, 100)}...</p>
        `;
        card.addEventListener('click', () => openModal(project));
        projectGrid.appendChild(card);
    });

    // --- TYPING EFFECT ---
    const typingElement = document.querySelector('.typing');
    const words = ["Software Developer", "AI/ML Enthusiast", "System Designer"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        const currentText = isDeleting 
            ? currentWord.substring(0, charIndex--)
            : currentWord.substring(0, charIndex++);
        
        typingElement.textContent = currentText;
        typingElement.innerHTML += '<span class="typing-cursor">|</span>';

        const typeSpeed = isDeleting ? 100 : 200;

        // The logic for changing state (typing -> deleting, and vice-versa)
        if (!isDeleting && charIndex === currentWord.length + 1) { // <-- FIX 1: Changed from .length to .length + 1
            // Finished typing the word
            isDeleting = true;
            setTimeout(type, 2000);
        } else if (isDeleting && charIndex === -1) { // <-- FIX 2: Changed from 0 to -1
            // Finished deleting the word
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 500);
        } else {
            // Continue typing or deleting
            setTimeout(type, typeSpeed);
        }
    }
    type();

    // --- SCROLL ANIMATIONS ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(section => {
        observer.observe(section);
    });

    // --- MODAL LOGIC ---
    const modal = document.getElementById('projectModal');
    const closeButton = document.querySelector('.close-button');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalTechStack = document.getElementById('modalTechStack');

    function openModal(project) {
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalTechStack.innerHTML = project.tech.map(t => `<span>${t}</span>`).join('');
        modal.style.display = 'block';
    }

    closeButton.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };

    // --- EMAILJS CONTACT FORM ---
    emailjs.init('85foQWAsvjZGNDg49'); // <-- IMPORTANT: PASTE YOUR PUBLIC KEY HERE

    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const serviceID = 'service_7sje1lu'; // <-- IMPORTANT: PASTE YOUR SERVICE ID HERE
        const templateID = 'template_byk3t41'; // <-- IMPORTANT: PASTE YOUR TEMPLATE ID HERE

        emailjs.sendForm(serviceID, templateID, this)
            .then(() => {
                formMessage.textContent = "Message sent successfully! I'll get back to you soon.";
                formMessage.style.color = "#4CAF50";
                contactForm.reset();
            }, (err) => {
                formMessage.textContent = "Failed to send message. Please try again or email me directly.";
                formMessage.style.color = "#F44336";
                console.error('EmailJS error:', JSON.stringify(err));
            });
    });
});