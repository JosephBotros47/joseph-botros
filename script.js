const words = [
    "Computer Science Student", 
    "Front End Developer",
    "Future AI Engineer", 
    "Competitive Programmer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterElement = document.getElementById("typewriter");

function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; 
        isDeleting = true;
    } 
    else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length; // الانتقال للكلمة التالية في المصفوفة
        typeSpeed = 500; // انتظر نصف ثانية قبل بدء كتابة الكلمة الجديدة
    }

    setTimeout(type, typeSpeed);
}

document.addEventListener("DOMContentLoaded", () => {
    setTimeout(type, 1000);
});

// ==========================================================================
// 4. حماية واجهة المستخدم (تعطيل الكليك يمين والاختصارات)
// ==========================================================================

document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

document.addEventListener('keydown', (e) => {
    // منع F12
    if (e.key === "F12") {
        e.preventDefault();
        return false;
    }
    
    if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'ج')) {
        e.preventDefault();
        return false;
    }

    if (e.ctrlKey && e.shiftKey && (e.key === 'Main' || e.key === 'J' || e.key === 'j' || e.key === 'ت')) {
        e.preventDefault();
        return false;
    }

    if (e.ctrlKey && (e.key === 'U' || e.key === 'u' || e.key === 'ع')) {
        e.preventDefault();
        return false;
    }
});