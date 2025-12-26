// Performance optimization: Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization: Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// DOM Content Loaded Event Listener
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Dark Mode
    initTheme();
    
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger
            const spans = hamburger.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
            });
        });
    }

    // Enhanced smooth scrolling for navigation links with animation
    const links = document.querySelectorAll('a[href^="#"]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Update active nav link on scroll
    const updateActiveNav = throttle(function() {
        const scrollPosition = window.scrollY + 100;
        
        navLinks.forEach(link => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                const targetTop = target.offsetTop;
                const targetBottom = targetTop + target.offsetHeight;
                
                if (scrollPosition >= targetTop && scrollPosition < targetBottom) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }, 100);
    
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                // Add active state to clicked link
                if (this.classList.contains('nav-link')) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                }

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Enhanced Contact Form Handler with Email
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            
            // Submit form via email
            if (submitContactForm(formData)) {
                // Reset form after successful submission
                this.reset();
            }
        });
    }

    // Enhanced Scroll animations with stagger effect
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add delay for stagger effect
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation with different animation types
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((el, index) => {
        if (index % 2 === 0) {
            el.classList.add('slide-in-left');
        } else {
            el.classList.add('slide-in-right');
        }
        observer.observe(el);
    });

    const packageCards = document.querySelectorAll('.package-card');
    packageCards.forEach((el, index) => {
        el.classList.add('scale-in');
        observer.observe(el);
    });

    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Animate section titles
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.classList.add('fade-in');
        observer.observe(title);
    });

    // Optimized Header background change on scroll with throttling
    const header = document.querySelector('.header');
    let ticking = false;
    
    if (header) {
        function updateHeader() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            ticking = false;
        }
        
        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(updateHeader);
                ticking = true;
            }
        }, { passive: true });
    }

    // Add parallax effect to hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallax = hero.querySelector('.hero-content');
            if (parallax && scrolled < window.innerHeight) {
                parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
                parallax.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
            }
        }, { passive: true });
    }

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        // Hide loader
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => {
                loader.classList.add('hidden');
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 500);
            }, 500);
        }
        // Animate hero content on load
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '1';
        }
    });
});

// Package Details Data
const packageDetails = {
    'Individual': {
        title: 'Individual Services',
        icon: 'fas fa-puzzle-piece',
        description: 'Choose specific services tailored to your exact needs. Perfect for students who need focused assistance on particular aspects of their academic work.',
        features: [
            'Project Writing Only - Complete project development from scratch',
            'Thesis Writing Only - Full thesis with proper structure and formatting',
            'Research Paper Only - Publication-ready research papers',
            'Data Analysis Only - Statistical analysis and interpretation',
            'Literature Review Only - Comprehensive literature review',
            'Plagiarism Check Reports - Detailed plagiarism analysis'
        ],
        benefits: [
            'Pay only for what you need',
            'Flexible pricing based on service type',
            'Quick turnaround times',
            'Expert assistance in specific areas',
            'Quality guaranteed with plagiarism reports'
        ],
        process: [
            'Submit your requirements',
            'Receive a customized quote',
            'Approval and payment',
            'Work begins with regular updates',
            'Delivery with plagiarism report'
        ],
        timeline: '1-4 weeks depending on service type'
    },
    'Complete': {
        title: 'Complete Package',
        icon: 'fas fa-star',
        description: 'All-inclusive academic support package covering every aspect of your project. The most comprehensive solution for students who want complete end-to-end assistance.',
        features: [
            'Complete Project Development - Full project from concept to completion',
            'Full Thesis Writing - Comprehensive thesis with all chapters',
            'Multiple Research Papers - 2-3 publication-ready papers',
            'Comprehensive Data Analysis - Advanced statistical analysis',
            'Complete Documentation - All required documentation and reports',
            'Ongoing Support - Continuous assistance throughout the process',
            'Plagiarism Check Reports - Multiple checks at different stages'
        ],
        benefits: [
            'Best value for money',
            'Comprehensive academic support',
            'Priority customer service',
            'Multiple revisions included',
            'Complete plagiarism-free guarantee',
            'Expert team dedicated to your project',
            'Timely delivery guaranteed'
        ],
        process: [
            'Initial consultation and requirement analysis',
            'Project plan and timeline discussion',
            'Agreement and payment',
            'Regular progress updates (weekly)',
            'Review and revision cycles',
            'Final delivery with all documentation',
            'Post-delivery support'
        ],
        timeline: '4-12 weeks depending on project complexity'
    },
    'Custom': {
        title: 'Custom Package',
        icon: 'fas fa-cogs',
        description: 'Tailored package designed specifically for your unique requirements. Perfect for students with specific needs or multiple projects.',
        features: [
            'Mix of Different Services - Combine any services you need',
            'Flexible Timeline - Work at your own pace',
            'Personalized Approach - Customized to your requirements',
            'Custom Requirements - Any specific needs accommodated',
            'Negotiable Terms - Flexible pricing and payment options'
        ],
        benefits: [
            '100% customized to your needs',
            'Flexible payment plans available',
            'Personal project manager assigned',
            'Unlimited revisions (within scope)',
            'Direct communication with experts',
            'Adaptable to your timeline'
        ],
        process: [
            'Detailed consultation call',
            'Custom package proposal',
            'Terms negotiation and agreement',
            'Flexible work schedule',
            'Regular check-ins and updates',
            'Delivery as per your timeline',
            'Extended support period'
        ],
        timeline: 'Flexible - Based on your requirements'
    },
    'Bachelor': {
        title: "Bachelor's Level Services",
        icon: 'fas fa-user-graduate',
        description: 'Professional academic assistance tailored for undergraduate students. Comprehensive support for final year projects, research work, and thesis writing.',
        features: [
            'Final Year Projects - Complete project development',
            'Research Projects - Academic research assistance',
            'Thesis Writing - Well-structured thesis papers',
            'Literature Review - Comprehensive literature analysis',
            'Data Analysis - Statistical analysis and interpretation',
            'Project Documentation - Complete documentation',
            'Plagiarism Check Reports - Detailed plagiarism analysis'
        ],
        benefits: [
            'Expert guidance for undergraduate level',
            'Proper academic formatting',
            'Quality research and analysis',
            'Plagiarism-free guarantee',
            'Timely delivery',
            'Affordable pricing'
        ],
        process: [
            'Submit project requirements',
            'Receive quote and timeline',
            'Project development begins',
            'Regular progress updates',
            'Review and feedback',
            'Final delivery with documentation'
        ],
        timeline: '2-6 weeks'
    },
    'Master': {
        title: "Master's Level Services",
        icon: 'fas fa-user-tie',
        description: 'Advanced academic support for Master\'s students. Expert assistance with thesis, research methodology, and advanced projects.',
        features: [
            "Master's Thesis - Comprehensive thesis writing",
            'Research Methodology - Proper research design',
            'Advanced Projects - Complex project development',
            'Statistical Analysis - Advanced statistical methods',
            'Research Papers - Publication-quality papers',
            'Dissertation Writing - Complete dissertation',
            'Plagiarism Check Reports - Multiple stage checks'
        ],
        benefits: [
            'Advanced level expertise',
            'Research methodology support',
            'Publication-ready quality',
            'Comprehensive analysis',
            'Academic excellence guaranteed',
            'Professional formatting'
        ],
        process: [
            'Detailed requirement analysis',
            'Research methodology discussion',
            'Thesis/project development',
            'Regular progress reviews',
            'Revisions and improvements',
            'Final submission ready work'
        ],
        timeline: '4-10 weeks'
    },
    'PhD': {
        title: 'PhD Level Services',
        icon: 'fas fa-brain',
        description: 'Premium academic support for PhD candidates. Expert assistance with dissertations, research proposals, and journal publications.',
        features: [
            'PhD Dissertation - Comprehensive dissertation writing',
            'Research Proposals - Detailed research proposals',
            'Journal Publications - High-impact journal papers',
            'Conference Papers - Conference-ready papers',
            'Advanced Research - In-depth research support',
            'Comprehensive Reviews - Systematic literature reviews',
            'Plagiarism Check Reports - Multiple verification stages'
        ],
        benefits: [
            'PhD-level expertise',
            'Publication support',
            'Research excellence',
            'Academic rigor',
            'Citation management',
            'Peer review preparation',
            'Highest quality standards'
        ],
        process: [
            'Initial consultation and research discussion',
            'Detailed proposal development',
            'Research and writing phase',
            'Regular expert reviews',
            'Revisions and refinements',
            'Publication preparation',
            'Final submission support'
        ],
        timeline: '8-16 weeks'
    }
};

// Contact Service Function - Now shows detailed package information
function contactService(serviceType) {
    // Show detailed package/service information modal
    showPackageDetailsModal(serviceType);
}

// Show Package Details Modal with comprehensive information
function showPackageDetailsModal(serviceType) {
    const packageInfo = packageDetails[serviceType];
    if (!packageInfo) {
        showContactModal(serviceType);
        return;
    }

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'package-details-modal';
    modal.innerHTML = `
        <div class="package-modal-content">
            <div class="package-modal-header" style="background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));">
                <div class="package-header-content">
                    <div class="package-icon">
                        <i class="${packageInfo.icon}"></i>
                    </div>
                    <div>
                        <h2>${packageInfo.title}</h2>
                        <p>${packageInfo.description}</p>
                    </div>
                </div>
                <button class="modal-close" onclick="closePackageModal()" aria-label="Close">&times;</button>
            </div>
            
            <div class="package-modal-body">
                <div class="package-sections">
                    <!-- Features Section -->
                    <section class="package-section">
                        <h3><i class="fas fa-list-check"></i> What's Included</h3>
                        <ul class="package-features-list">
                            ${packageInfo.features.map(feature => `<li><i class="fas fa-check-circle"></i> ${feature}</li>`).join('')}
                        </ul>
                    </section>

                    <!-- Benefits Section -->
                    <section class="package-section">
                        <h3><i class="fas fa-star"></i> Key Benefits</h3>
                        <div class="benefits-grid">
                            ${packageInfo.benefits.map(benefit => `
                                <div class="benefit-item">
                                    <i class="fas fa-check"></i>
                                    <span>${benefit}</span>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <!-- Process Section -->
                    <section class="package-section">
                        <h3><i class="fas fa-route"></i> Our Process</h3>
                        <div class="process-timeline">
                            ${packageInfo.process.map((step, index) => `
                                <div class="process-step">
                                    <div class="step-number">${index + 1}</div>
                                    <div class="step-content">
                                        <p>${step}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </section>

                    <!-- Timeline Section -->
                    <section class="package-section timeline-section">
                        <div class="timeline-info">
                            <i class="fas fa-clock"></i>
                            <div>
                                <h4>Estimated Timeline</h4>
                                <p>${packageInfo.timeline}</p>
                            </div>
                        </div>
                    </section>
                </div>

                <!-- Contact Form Section -->
                <div class="package-contact-section">
                    <h3><i class="fas fa-paper-plane"></i> Get Started Now</h3>
                    <p>Fill out the form below and we'll get back to you within 24 hours with a customized quote.</p>
                    
                    <form id="packageContactForm" class="package-contact-form">
                        <input type="hidden" name="serviceType" value="${serviceType}">
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label for="packageName"><i class="fas fa-user"></i> Your Name</label>
                                <input type="text" id="packageName" name="name" placeholder="Enter your full name" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="packageEmail"><i class="fas fa-envelope"></i> Email Address</label>
                                <input type="email" id="packageEmail" name="email" placeholder="your.email@example.com" required>
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label for="packagePhone"><i class="fas fa-phone"></i> Phone Number</label>
                                <input type="tel" id="packagePhone" name="phone" placeholder="+91 1234567890" required>
                            </div>
                            
                            <div class="form-group">
                                <label for="packageUrgency"><i class="fas fa-calendar-alt"></i> Urgency</label>
                                <select id="packageUrgency" name="urgency" required>
                                    <option value="">Select timeline</option>
                                    <option value="urgent">Urgent (1-2 weeks)</option>
                                    <option value="normal">Normal (2-4 weeks)</option>
                                    <option value="flexible">Flexible (4+ weeks)</option>
                                </select>
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="packageRequirements"><i class="fas fa-file-alt"></i> Project Requirements</label>
                            <textarea id="packageRequirements" name="requirements" rows="5" placeholder="Please describe your project requirements, topic, word count, formatting style, and any specific instructions..." required></textarea>
                        </div>

                        <div class="form-group">
                            <label for="packageBudget"><i class="fas fa-dollar-sign"></i> Budget Range (Optional)</label>
                            <select id="packageBudget" name="budget">
                                <option value="">Select budget range</option>
                                <option value="under-5k">Under ₹5,000</option>
                                <option value="5k-10k">₹5,000 - ₹10,000</option>
                                <option value="10k-20k">₹10,000 - ₹20,000</option>
                                <option value="20k-50k">₹20,000 - ₹50,000</option>
                                <option value="50k-plus">₹50,000+</option>
                                <option value="discuss">Prefer to discuss</option>
                            </select>
                        </div>

                        <div class="form-actions">
                            <button type="submit" class="btn btn-primary btn-large">
                                <i class="fas fa-paper-plane"></i> Submit Inquiry
                            </button>
                            <div class="quick-contact">
                                <p>Or contact us directly:</p>
                                <div class="quick-contact-buttons">
                                    <a href="tel:+917081000211" class="btn btn-outline">
                                        <i class="fas fa-phone"></i> Call Now
                                    </a>
                                    <a href="mailto:faraazkalim9@gmail.com" class="btn btn-outline">
                                        <i class="fas fa-envelope"></i> Email Us
                                    </a>
                                    <a href="https://wa.me/917081000211" class="btn btn-outline whatsapp-btn" target="_blank">
                                        <i class="fab fa-whatsapp"></i> WhatsApp
                                    </a>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;

    // Add modal styles if not already added
    addPackageModalStyles();

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // Animate modal entrance
    setTimeout(() => {
        modal.classList.add('visible');
    }, 10);

    // Handle form submission
    const form = modal.querySelector('#packageContactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handlePackageFormSubmission(this, serviceType);
        });
    }

    // Close modal on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closePackageModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.parentElement) {
            closePackageModal();
        }
    });
}

// Close Package Modal
function closePackageModal() {
    const modal = document.querySelector('.package-details-modal');
    if (modal) {
        modal.classList.remove('visible');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Handle Package Form Submission
function handlePackageFormSubmission(form, serviceType) {
    const formData = new FormData(form);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        serviceType: serviceType,
        urgency: formData.get('urgency'),
        requirements: formData.get('requirements'),
        budget: formData.get('budget')
    };

    // Create email content
    const emailSubject = `New ${packageDetails[serviceType]?.title || serviceType} Inquiry - ${data.name}`;
    const emailBody = `
Package/Service: ${packageDetails[serviceType]?.title || serviceType}
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Urgency: ${data.urgency}
Budget: ${data.budget || 'Not specified'}

Requirements:
${data.requirements}

---
This inquiry was submitted through the AcademicPro Services website.
Contact: +91 7081000211 | faraazkalim9@gmail.com
    `;

    // Create mailto link
    const mailtoLink = `mailto:faraazkalim9@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Try to open email client
    window.open(mailtoLink, '_blank');
    
    // Show success message
    showNotification('Thank you! Your inquiry has been prepared. Please send the email or contact us directly at +91 7081000211.', 'success');
    
    // Reset form
    form.reset();
    
    // Optionally close modal after a delay
    setTimeout(() => {
        closePackageModal();
    }, 2000);
}

// Add Package Modal Styles
function addPackageModalStyles() {
    if (document.querySelector('#package-modal-styles')) return;

    const styles = document.createElement('style');
    styles.id = 'package-modal-styles';
    styles.textContent = `
        .package-details-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.85);
            backdrop-filter: blur(5px);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
            padding: 20px;
            overflow-y: auto;
        }

        .package-details-modal.visible {
            opacity: 1;
        }

        .package-modal-content {
            background: var(--card-bg, white);
            border-radius: 20px;
            max-width: 900px;
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            animation: packageModalSlideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            transform: translateY(20px);
            transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .package-details-modal.visible .package-modal-content {
            transform: translateY(0);
        }

        @keyframes packageModalSlideIn {
            from {
                opacity: 0;
                transform: translateY(50px) scale(0.95);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        .package-modal-header {
            padding: 2.5rem;
            color: white;
            border-radius: 20px 20px 0 0;
            position: relative;
        }

        .package-header-content {
            display: flex;
            align-items: center;
            gap: 1.5rem;
        }

        .package-icon {
            font-size: 3rem;
            background: rgba(255, 255, 255, 0.2);
            width: 80px;
            height: 80px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            backdrop-filter: blur(10px);
            animation: iconFloat 3s ease-in-out infinite;
        }

        @keyframes iconFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
        }

        .package-modal-header h2 {
            margin: 0 0 0.5rem 0;
            font-size: 2rem;
            font-weight: 700;
        }

        .package-modal-header p {
            margin: 0;
            opacity: 0.95;
            font-size: 1.1rem;
        }

        .package-modal-header .modal-close {
            position: absolute;
            top: 1.5rem;
            right: 1.5rem;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            font-size: 2rem;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
        }

        .package-modal-header .modal-close:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: rotate(90deg) scale(1.1);
        }

        .package-modal-body {
            padding: 2.5rem;
        }

        .package-sections {
            margin-bottom: 3rem;
        }

        .package-section {
            margin-bottom: 2.5rem;
            padding-bottom: 2rem;
            border-bottom: 2px solid var(--border-color, #e9ecef);
        }

        .package-section:last-child {
            border-bottom: none;
        }

        .package-section h3 {
            font-size: 1.5rem;
            margin-bottom: 1.5rem;
            color: var(--text-primary, #333);
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }

        .package-section h3 i {
            color: var(--accent-primary, #667eea);
        }

        .package-features-list {
            list-style: none;
            padding: 0;
        }

        .package-features-list li {
            padding: 0.75rem 0;
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            color: var(--text-secondary, #666);
            font-size: 1.05rem;
        }

        .package-features-list li i {
            color: var(--success-color, #28a745);
            margin-top: 0.25rem;
            flex-shrink: 0;
        }

        .benefits-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1rem;
        }

        .benefit-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 1rem;
            background: var(--bg-secondary, #f8f9fa);
            border-radius: 10px;
            transition: all 0.3s ease;
        }

        .benefit-item:hover {
            background: var(--accent-primary, #667eea);
            color: white;
            transform: translateX(5px);
        }

        .benefit-item i {
            color: var(--accent-primary, #667eea);
            font-size: 1.2rem;
        }

        .benefit-item:hover i {
            color: white;
        }

        .process-timeline {
            position: relative;
            padding-left: 2rem;
        }

        .process-timeline::before {
            content: '';
            position: absolute;
            left: 15px;
            top: 0;
            bottom: 0;
            width: 2px;
            background: linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary));
        }

        .process-step {
            position: relative;
            margin-bottom: 2rem;
            display: flex;
            gap: 1.5rem;
        }

        .step-number {
            width: 35px;
            height: 35px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            flex-shrink: 0;
            position: relative;
            z-index: 1;
            box-shadow: 0 4px 10px rgba(102, 126, 234, 0.3);
        }

        .step-content {
            flex: 1;
            padding-top: 0.5rem;
            color: var(--text-secondary, #666);
        }

        .timeline-section {
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
            padding: 1.5rem;
            border-radius: 15px;
            border: none !important;
        }

        .timeline-info {
            display: flex;
            align-items: center;
            gap: 1.5rem;
        }

        .timeline-info i {
            font-size: 2.5rem;
            color: var(--accent-primary, #667eea);
        }

        .timeline-info h4 {
            margin: 0 0 0.5rem 0;
            color: var(--text-primary, #333);
        }

        .timeline-info p {
            margin: 0;
            font-size: 1.1rem;
            font-weight: 600;
            color: var(--accent-primary, #667eea);
        }

        .package-contact-section {
            background: var(--bg-secondary, #f8f9fa);
            padding: 2rem;
            border-radius: 15px;
            margin-top: 2rem;
        }

        .package-contact-section h3 {
            margin: 0 0 0.5rem 0;
            color: var(--text-primary, #333);
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }

        .package-contact-section > p {
            color: var(--text-secondary, #666);
            margin-bottom: 1.5rem;
        }

        .package-contact-form {
            margin-top: 1.5rem;
        }

        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-bottom: 1rem;
        }

        .package-contact-form .form-group {
            margin-bottom: 1.5rem;
        }

        .package-contact-form label {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 0.5rem;
            font-weight: 600;
            color: var(--text-primary, #333);
        }

        .package-contact-form label i {
            color: var(--accent-primary, #667eea);
        }

        .package-contact-form input,
        .package-contact-form select,
        .package-contact-form textarea {
            width: 100%;
            padding: 12px 15px;
            border: 2px solid var(--border-color, #e9ecef);
            border-radius: 10px;
            font-size: 1rem;
            transition: all 0.3s ease;
            background: white;
            color: var(--text-primary, #333);
        }

        .package-contact-form input:focus,
        .package-contact-form select:focus,
        .package-contact-form textarea:focus {
            outline: none;
            border-color: var(--accent-primary, #667eea);
            box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
            transform: translateY(-2px);
        }

        .form-actions {
            margin-top: 2rem;
        }

        .btn-large {
            padding: 15px 40px;
            font-size: 1.1rem;
            width: 100%;
            margin-bottom: 1.5rem;
        }

        .quick-contact {
            text-align: center;
            padding-top: 1.5rem;
            border-top: 2px solid var(--border-color, #e9ecef);
        }

        .quick-contact p {
            margin-bottom: 1rem;
            color: var(--text-secondary, #666);
            font-weight: 600;
        }

        .quick-contact-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
        }

        .whatsapp-btn {
            background: #25D366;
            color: white;
            border-color: #25D366;
        }

        .whatsapp-btn:hover {
            background: #20BA5A;
            border-color: #20BA5A;
            color: white;
        }

        @media (max-width: 768px) {
            .package-details-modal {
                padding: 10px;
            }

            .package-modal-content {
                max-height: 95vh;
            }

            .package-modal-header {
                padding: 1.5rem;
            }

            .package-header-content {
                flex-direction: column;
                text-align: center;
            }

            .package-icon {
                width: 60px;
                height: 60px;
                font-size: 2rem;
            }

            .package-modal-header h2 {
                font-size: 1.5rem;
            }

            .package-modal-body {
                padding: 1.5rem;
            }

            .form-row {
                grid-template-columns: 1fr;
            }

            .benefits-grid {
                grid-template-columns: 1fr;
            }

            .quick-contact-buttons {
                flex-direction: column;
            }

            .quick-contact-buttons .btn {
                width: 100%;
            }
        }

        [data-theme="dark"] .package-modal-content {
            background: var(--card-bg);
        }

        [data-theme="dark"] .package-section {
            border-color: var(--border-color);
        }

        [data-theme="dark"] .benefit-item {
            background: var(--bg-tertiary);
        }

        [data-theme="dark"] .package-contact-section {
            background: var(--bg-tertiary);
        }

        [data-theme="dark"] .package-contact-form input,
        [data-theme="dark"] .package-contact-form select,
        [data-theme="dark"] .package-contact-form textarea {
            background: var(--card-bg);
            border-color: var(--border-color);
            color: var(--text-primary);
        }
    `;
    document.head.appendChild(styles);
}

// Show Contact Modal
function showContactModal(serviceType) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'contact-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Contact for ${serviceType} Services</h3>
                <button class="modal-close" onclick="closeModal()">&times;</button>
            </div>
            <div class="modal-body">
                <p>Thank you for your interest in our ${serviceType} services!</p>
                <div class="contact-details">
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <div>
                            <h4>Phone</h4>
                            <p><a href="tel:+917081000211">+91 7081000211</a></p>
                        </div>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <div>
                            <h4>Email</h4>
                            <p><a href="mailto:faraazkalim9@gmail.com">faraazkalim9@gmail.com</a></p>
                        </div>
                    </div>
                </div>
                <p>Contact us to discuss your requirements and receive a customized quote with plagiarism-free guarantee.</p>
                <div class="modal-buttons">
                    <a href="tel:+917081000211" class="btn btn-primary">Call Now</a>
                    <a href="#contact" class="btn btn-outline" onclick="closeModal()">Send Message</a>
                </div>
            </div>
        </div>
    `;

    // Add modal styles
    const modalStyles = `
        <style>
            .contact-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            }
            
            .modal-content {
                background: white;
                border-radius: 15px;
                max-width: 500px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                animation: slideIn 0.3s ease;
            }
            
            .modal-header {
                padding: 2rem 2rem 1rem;
                display: flex;
                justify-content: space-between;
                align-items: center;
                border-bottom: 1px solid #eee;
            }
            
            .modal-header h3 {
                margin: 0;
                color: #333;
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 2rem;
                color: #999;
                cursor: pointer;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .modal-close:hover {
                color: #333;
            }
            
            .modal-body {
                padding: 2rem;
            }
            
            .modal-body .contact-details {
                margin: 2rem 0;
            }
            
            .modal-body .contact-item {
                display: flex;
                align-items: flex-start;
                margin-bottom: 1.5rem;
            }
            
            .modal-body .contact-item i {
                font-size: 1.2rem;
                color: #667eea;
                margin-right: 1rem;
                margin-top: 0.25rem;
            }
            
            .modal-body .contact-item h4 {
                margin: 0 0 0.5rem 0;
                color: #333;
            }
            
            .modal-body .contact-item p {
                margin: 0;
                color: #666;
            }
            
            .modal-body .contact-item a {
                color: #667eea;
                text-decoration: none;
            }
            
            .modal-body .contact-item a:hover {
                text-decoration: underline;
            }
            
            .modal-buttons {
                display: flex;
                gap: 1rem;
                margin-top: 2rem;
                flex-wrap: wrap;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideIn {
                from { transform: translateY(-50px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            
            @media (max-width: 480px) {
                .modal-content {
                    width: 95%;
                    margin: 1rem;
                }
                
                .modal-header,
                .modal-body {
                    padding: 1.5rem;
                }
                
                .modal-buttons {
                    flex-direction: column;
                }
            }
        </style>
    `;

    // Add styles to head if not already added
    if (!document.querySelector('#modal-styles')) {
        const styleElement = document.createElement('style');
        styleElement.id = 'modal-styles';
        styleElement.textContent = modalStyles;
        document.head.appendChild(styleElement);
    }

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // Close modal on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// Close Modal Function
function closeModal() {
    const modal = document.querySelector('.contact-modal');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = 'auto';
        }, 300);
    }
}

// Add fadeOut animation
const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(fadeOutStyle);

// Show Notification Function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;

    // Add notification styles
    const notificationStyles = `
        <style>
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                max-width: 400px;
                z-index: 10001;
                animation: slideInRight 0.3s ease;
            }
            
            .notification.success {
                background: #d4edda;
                border-left: 4px solid #28a745;
                color: #155724;
            }
            
            .notification.info {
                background: #d1ecf1;
                border-left: 4px solid #17a2b8;
                color: #0c5460;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                padding: 1rem;
                border-radius: 5px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            }
            
            .notification-content i {
                margin-right: 10px;
                font-size: 1.2rem;
            }
            
            .notification-content span {
                flex: 1;
                margin-right: 10px;
            }
            
            .notification-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: inherit;
                opacity: 0.7;
            }
            
            .notification-close:hover {
                opacity: 1;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @media (max-width: 480px) {
                .notification {
                    right: 10px;
                    left: 10px;
                    max-width: none;
                }
            }
        </style>
    `;

    // Add notification styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styleElement = document.createElement('style');
        styleElement.id = 'notification-styles';
        styleElement.textContent = notificationStyles;
        document.head.appendChild(styleElement);
    }

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

// Add slideOut animation
const slideOutStyle = document.createElement('style');
slideOutStyle.textContent = `
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(slideOutStyle);

// Optimized Scroll to top functionality with throttle
const handleScroll = throttle(function() {
    const scrollButton = document.querySelector('.scroll-to-top');
    if (window.scrollY > 300) {
        if (!scrollButton) {
            createScrollToTopButton();
        } else {
            scrollButton.style.display = 'flex';
            scrollButton.style.opacity = '1';
        }
    } else if (scrollButton) {
        scrollButton.style.opacity = '0';
        setTimeout(() => {
            if (scrollButton && window.scrollY <= 300) {
                scrollButton.style.display = 'none';
            }
        }, 300);
    }
}, 100);

window.addEventListener('scroll', handleScroll, { passive: true });

function createScrollToTopButton() {
    const button = document.createElement('button');
    button.className = 'scroll-to-top';
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    const buttonStyles = `
        <style>
            .scroll-to-top {
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                border: none;
                border-radius: 50%;
                width: 50px;
                height: 50px;
                font-size: 1.2rem;
                cursor: pointer;
                box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                z-index: 1000;
                display: none;
                align-items: center;
                justify-content: center;
                opacity: 0;
                will-change: transform, opacity;
                backface-visibility: hidden;
            }
            
            .scroll-to-top:hover {
                background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
                transform: translateY(-5px) scale(1.1);
                box-shadow: 0 8px 20px rgba(102, 126, 234, 0.5);
            }
            
            .scroll-to-top:active {
                transform: translateY(-3px) scale(1.05);
            }
            
            .scroll-to-top i {
                animation: bounce 2s ease-in-out infinite;
            }
        </style>
    `;

    if (!document.querySelector('#scroll-button-styles')) {
        const styleElement = document.createElement('style');
        styleElement.id = 'scroll-button-styles';
        styleElement.textContent = buttonStyles;
        document.head.appendChild(styleElement);
    }

    document.body.appendChild(button);
}

// Dark Mode Functionality
function initTheme() {
    // Check for saved theme preference or default to 'light' mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Update theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    
    if (themeToggle && themeIcon) {
        // Set initial icon
        themeIcon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        
        // Add click event listener
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Update theme
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update theme toggle icon
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        themeIcon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    // Add transition effect
    document.body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

// Enhanced Form Submission with Email
function submitContactForm(formData) {
    const name = formData.get('name');
    const email = formData.get('email');
    const service = formData.get('service');
    const message = formData.get('message');
    
    // Create email content
    const emailSubject = `New Academic Service Inquiry - ${service}`;
    const emailBody = `
Name: ${name}
Email: ${email}
Service Type: ${service}

Message:
${message}

---
This inquiry was submitted through the Academic Services website.`;
    
    // Create mailto link
    const mailtoLink = `mailto:faraazkalim9@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Try to open email client
    const emailWindow = window.open(mailtoLink, '_blank');
    
    // Fallback: Show success message with phone contact
    setTimeout(() => {
        if (!emailWindow || emailWindow.closed) {
            showNotification('Email client opened! If it didn\'t work, please call +91 7081000211.', 'success');
        } else {
            showNotification('Thank you! Your inquiry has been prepared in your email client. Please send the email or call +91 7081000211.', 'success');
        }
    }, 1000);
    
    return true;
}


// Add system theme detection
function detectSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }
    return 'light';
}

// Listen for system theme changes
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
        // Only auto-switch if user hasn't manually set a preference
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            
            const themeIcon = document.getElementById('themeIcon');
            if (themeIcon) {
                themeIcon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        }
    });
}
