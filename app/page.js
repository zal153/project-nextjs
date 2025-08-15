"use client";
import { useEffect } from "react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    // Custom Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    const handleMouseMove = (e) => {
      if (cursorDot && cursorOutline) {
        cursorDot.style.left = e.clientX - 4 + 'px';
        cursorDot.style.top = e.clientY - 4 + 'px';
        cursorOutline.style.left = e.clientX - 20 + 'px';
        cursorOutline.style.top = e.clientY - 20 + 'px';
      }
    };

    const handleMouseDown = () => {
      if (cursorDot && cursorOutline) {
        cursorDot.style.transform = 'scale(0.5)';
        cursorOutline.style.transform = 'scale(0.8)';
      }
    };

    const handleMouseUp = () => {
      if (cursorDot && cursorOutline) {
        cursorDot.style.transform = 'scale(1)';
        cursorOutline.style.transform = 'scale(1)';
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
      const handleMobileMenuToggle = () => {
        mobileMenu.classList.toggle('hidden');
      };
      mobileMenuBtn.addEventListener('click', handleMobileMenuToggle);
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          if (mobileMenu) {
            mobileMenu.classList.add('hidden');
          }
        }
      });
    });

    // Navbar Background on Scroll
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
      if (navbar) {
        if (window.scrollY > 100) {
          navbar.style.background = 'rgba(0, 0, 0, 0.9)';
          navbar.style.backdropFilter = 'blur(20px)';
        } else {
          navbar.style.background = 'rgba(255, 255, 255, 0.1)';
          navbar.style.backdropFilter = 'blur(10px)';
        }
      }
    };
    window.addEventListener('scroll', handleScroll);

    // Animate on Scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationDelay = '0s';
          entry.target.classList.add('animate-fade-in');

          // Animate skill bars
          if (entry.target.classList.contains('skill-item')) {
            const skillBar = entry.target.querySelector('.skill-bar');
            const skillLevel = entry.target.dataset.skill;
            if (skillBar && skillLevel) {
              setTimeout(() => {
                skillBar.style.width = skillLevel + '%';
              }, 500);
            }
          }
        }
      });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.animate-slide-up, .skill-item, .project-card, .contact-item').forEach(el => {
      observer.observe(el);
    });

    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');

    const handleBackToTopVisibility = () => {
      if (backToTopBtn) {
        if (window.scrollY > 300) {
          backToTopBtn.style.opacity = '1';
          backToTopBtn.style.visibility = 'visible';
        } else {
          backToTopBtn.style.opacity = '0';
          backToTopBtn.style.visibility = 'hidden';
        }
      }
    };

    window.addEventListener('scroll', handleBackToTopVisibility);

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }

    // Notification System
    function showNotification(message, type = 'info') {
      // Hapus notifikasi sebelumnya jika ada
      const existingNotification = document.querySelector('.notification-toast');
      if (existingNotification) {
        existingNotification.remove();
      }

      const notification = document.createElement('div');
      notification.className = `notification-toast fixed top-24 right-6 p-4 rounded-lg shadow-xl z-50 transition-all duration-500 ${type === 'success' ? 'bg-green-500 text-white' : 'bg-blue-600 text-white'
        }`;

      // Awalnya set posisi di luar layar
      notification.style.transform = 'translateX(100%)';

      notification.innerHTML = `
        <div class="flex items-center space-x-3">
          <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'} text-xl"></i>
          <span class="font-medium">${message}</span>
        </div>
        <button class="absolute top-2 right-2 text-white hover:text-gray-200">
          <i class="fas fa-times"></i>
        </button>
      `;

      document.body.appendChild(notification);

      // Penting: Berikan sedikit delay untuk memastikan elemen sudah ter-render sepenuhnya
      setTimeout(() => {
        notification.style.transform = 'translateX(0)';
      }, 10);

      // Add close button handler
      const closeBtn = notification.querySelector('button');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          notification.style.transform = 'translateX(100%)';
          setTimeout(() => {
            if (document.body.contains(notification)) {
              document.body.removeChild(notification);
            }
          }, 500);
        });
      }

      // Hide notification after 5 seconds
      setTimeout(() => {
        if (document.body.contains(notification)) {
          notification.style.transform = 'translateX(100%)';
          setTimeout(() => {
            if (document.body.contains(notification)) {
              document.body.removeChild(notification);
            }
          }, 500);
        }
      }, 5000);

      return notification;
    }

    // Contact Form Handler
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
      const handleContactSubmit = async (e) => {
        e.preventDefault();

        const submitBtn = document.getElementById('submit-button');

        if (submitBtn) {
          // Original button text
          const originalText = submitBtn.textContent;

          // Show loading state
          submitBtn.disabled = true;
          submitBtn.innerHTML = `
            <span>Mengirim...</span>
            <i class="fas fa-spinner fa-spin ml-2"></i>
          `;

          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 2000));

          // Show success state
          submitBtn.innerHTML = `
            <span>Pesan Terkirim!</span>
            <i class="fas fa-check ml-2"></i>
          `;
          submitBtn.classList.remove('from-slate-800', 'to-blue-600');
          submitBtn.classList.add('from-green-500', 'to-green-600');

          // Reset form
          contactForm.reset();

          // Show success message
          showNotification('Pesan berhasil dikirim! Terima kasih atas kontaknya.', 'success');

          // Reset button after 3 seconds
          setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.classList.remove('from-green-500', 'to-green-600');
            submitBtn.classList.add('from-slate-800', 'to-blue-600');
          }, 3000);
        }
      };

      contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Typing Effect for Hero Section
    function typeWriter(element, text, speed = 100) {
      let i = 0;
      element.textContent = '';

      function type() {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
          setTimeout(type, speed);
        }
      }
      type();
    }

    // Initialize typing effect when page loads
    const heroTitle = document.querySelector('#home h1');
    if (heroTitle) {
      setTimeout(() => {
        typeWriter(heroTitle, 'Halo!', 200);
      }, 1000);
    }

    // Parallax Effect
    const handleParallaxScroll = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.animate-float');

      parallaxElements.forEach((element, index) => {
        const speed = 0.1 * (index + 1);
        element.style.transform = `translateY(${scrolled * speed}px)`;
      });
    };

    window.addEventListener('scroll', handleParallaxScroll);

    // Project Card Hover Effects
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
      });
    });

    // Active Navigation Highlighting
    const handleActiveNavigation = () => {
      const sections = document.querySelectorAll('section[id]');
      const navLinks = document.querySelectorAll('.nav-link');

      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 200;
        if (pageYOffset >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('text-blue-400', 'font-semibold');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('text-blue-400', 'font-semibold');
        }
      });
    };

    window.addEventListener('scroll', handleActiveNavigation);

    // Performance Optimization - Debounce scroll events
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

    // Apply debounce to scroll events
    const debouncedScroll = debounce(() => {
      // Scroll-dependent functions here
    }, 10);

    window.addEventListener('scroll', debouncedScroll);

    // Easter Egg - Konami Code
    let konamiCode = [];
    const konamiSequence = [
      'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
      'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
      'KeyB', 'KeyA'
    ];

    const handleKonamiCode = (e) => {
      konamiCode.push(e.code);
      if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
      }

      if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        showNotification('🎉 Konami Code activated! You found the easter egg!', 'success');
        // Add special effect
        document.body.style.animation = 'pulse 0.5s ease-in-out 3';
        konamiCode = [];
      }
    };

    document.addEventListener('keydown', handleKonamiCode);

    // Cleanup function
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleBackToTopVisibility);
      window.removeEventListener('scroll', handleParallaxScroll);
      window.removeEventListener('scroll', handleActiveNavigation);
      window.removeEventListener('scroll', debouncedScroll);
      document.removeEventListener('keydown', handleKonamiCode);

      if (mobileMenuBtn) {
        mobileMenuBtn.removeEventListener('click', () => { });
      }

      if (contactForm) {
        contactForm.removeEventListener('submit', () => { });
      }

      if (backToTopBtn) {
        backToTopBtn.removeEventListener('click', () => { });
      }

      observer.disconnect();
    };
  }, []);

  return (
    <div>
      {/* Custom Cursor */}
      <div className="cursor-dot"></div>
      <div className="cursor-outline"></div>

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />

      {/* Back to Top Button */}
      <button
        id="back-to-top"
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-slate-700 to-blue-600 rounded-full shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1 opacity-0 invisible z-40"
      >
        <i className="fas fa-chevron-up text-white"></i>
      </button>
    </div>
  );
}
