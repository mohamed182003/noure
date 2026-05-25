document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. شاشة التحميل (Loader) ---
    const loader = document.getElementById('loader');
    const mainContent = document.getElementById('main-content');
    
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            mainContent.classList.remove('hidden');
            // تأخير بسيط لبدء الأنيميشن الخاص بظهور الصفحة
            setTimeout(() => {
                mainContent.classList.add('visible');
            }, 100);
        }, 1000);
    }, 2000); // الشاشة هتستمر ثانيتين قبل ما تختفي


    // --- 2. التحكم في الموسيقى ---
    const musicBtn = document.getElementById('music-btn');
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;

    // محاولة تشغيل الأغنية تلقائياً
    const attemptPlay = () => {
        bgMusic.play().then(() => {
            isPlaying = true;
            musicBtn.innerHTML = '🔇 إيقاف الموسيقى';
        }).catch(error => {
            // لو المتصفح منع التشغيل التلقائي، هنشغلها مع أول لمسة للشاشة
            document.addEventListener('click', startMusicOnInteraction, { once: true });
            document.addEventListener('touchstart', startMusicOnInteraction, { once: true });
        });
    };

    const startMusicOnInteraction = () => {
        if (!isPlaying) attemptPlay();
    };

    attemptPlay(); // تشغيل الكود بمجرد تحميل الصفحة

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.innerHTML = '🎵 تشغيل الموسيقى';
        } else {
            bgMusic.play();
            musicBtn.innerHTML = '🔇 إيقاف الموسيقى';
        }
        isPlaying = !isPlaying;
    });


    // --- 3. النافذة المنبثقة (Modal) ---
    const modal = document.getElementById('message-modal');
    const openModalBtn = document.getElementById('open-modal-btn');
    const closeBtn = document.querySelector('.close-btn');

    // نصوص الرسالة
    const titleText = "يا نور...";
    const bodyText = "حبيت أعملك حاجة مختلفة تفضل معاكي دايماً. حاجة تشوفيها وقت ما تكوني محتاجة تبتسمي، وتفتكري قد إيه وجودك بيفرق.\n\nكل لحظة وكل ضحكة معاكي ليها مكان خاص جدًا في قلبي. شكراً على كل حاجة حلوة بتعمليها من غير ما تقصدي، وشكراً لأنك ببساطة.. إنتي. 🤍";

    let typingTimeout;
    let letterTimeout;
    let openTimeout;

    // دالة تأثير الآلة الكاتبة
    const typeText = (element, text, speed, callback) => {
        let i = 0;
        element.innerHTML = '';
        const type = () => {
            if (i < text.length) {
                if (text.charAt(i) === '\n') {
                    element.innerHTML += '<br>';
                } else {
                    element.innerHTML += text.charAt(i);
                }
                i++;
                typingTimeout = setTimeout(type, speed);
            } else if (callback) {
                callback();
            }
        };
        type();
    };

    const resetAndCloseModal = () => {
        modal.classList.remove('show');
        clearTimeout(openTimeout);
        clearTimeout(letterTimeout);
        clearTimeout(typingTimeout);
        document.getElementById('envelope').classList.remove('open');
        document.getElementById('typing-title').innerHTML = '';
        document.getElementById('typing-text').innerHTML = '';
    };

    openModalBtn.addEventListener('click', () => {
        document.getElementById('envelope').classList.remove('open');
        document.getElementById('typing-title').innerHTML = '';
        document.getElementById('typing-text').innerHTML = '';
        modal.classList.add('show');

        openTimeout = setTimeout(() => {
            document.getElementById('envelope').classList.add('open');
            
            letterTimeout = setTimeout(() => {
                typeText(document.getElementById('typing-title'), titleText, 100, () => {
                    typeText(document.getElementById('typing-text'), bodyText, 40);
                });
            }, 1500); // الانتظار حتى خروج الورقة بالكامل
        }, 600); // تأخير بسيط قبل فتح الجواب
    });

    closeBtn.addEventListener('click', resetAndCloseModal);

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            resetAndCloseModal();
        }
    });


    // --- 4. تأثيرات التمرير (Scroll Reveal) ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(el => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // لتشغيلها على العناصر الظاهرة في البداية


    // --- 5. العداد (Count Up Timer) ---
    // قم بتغيير هذا التاريخ إلى تاريخ اليوم الأول الذي عرفت فيه نور
    const startDate = new Date("2026-01-24T00:00:00").getTime();

    const updateTimer = () => {
        const now = new Date().getTime();
        const difference = now - startDate;

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days;
        document.getElementById("hours").innerText = hours;
        document.getElementById("minutes").innerText = minutes;
        document.getElementById("seconds").innerText = seconds;
    };

    setInterval(updateTimer, 1000);


    // --- 6. تأثيرات الخلفية المتحركة (قلوب ونجوم) ---
    const backgroundContainer = document.getElementById('background-effects');
    const icons = ['❤️', '✨', '🌸', '🤍'];

    const createFloatingItem = () => {
        const item = document.createElement('div');
        item.classList.add('floating-item');
        
        // اختيار أيقونة عشوائية
        item.innerText = icons[Math.floor(Math.random() * icons.length)];
        
        // حجم وموقع عشوائي
        const size = Math.random() * 1.5 + 0.5; // من 0.5 إلى 2 rem
        item.style.fontSize = `${size}rem`;
        item.style.left = `${Math.random() * 100}vw`;
        
        // سرعة حركة عشوائية
        const duration = Math.random() * 10 + 10; // من 10 إلى 20 ثانية
        item.style.animationDuration = `${duration}s`;
        
        backgroundContainer.appendChild(item);

        // إزالة العنصر بعد انتهاء الأنيميشن لتخفيف الحمل على المتصفح
        setTimeout(() => {
            item.remove();
        }, duration * 1000);
    }

    // إنشاء عنصر جديد كل 800 ملي ثانية
    setInterval(createFloatingItem, 800);

    // --- 7. التمرير السلس للسهم ---
    const scrollArrow = document.getElementById('scroll-arrow');
    const reasonsSection = document.querySelector('.reasons');

    if (scrollArrow && reasonsSection) {
        scrollArrow.addEventListener('click', () => {
            reasonsSection.scrollIntoView({ behavior: 'smooth' });
        });
    }
});