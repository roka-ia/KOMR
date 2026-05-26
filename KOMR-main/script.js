// // Theme toggle: robust and waits for DOM
// document.addEventListener('DOMContentLoaded', () => {
//     const themeToggle = document.getElementById('theme-toggle');
//     const storedTheme = localStorage.getItem('theme');
//     const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
//     const initialTheme = storedTheme ?? (prefersDark ? 'dark' : 'light');

//     // apply theme
//     document.documentElement.setAttribute('data-theme', initialTheme);

//     // helper to update toggle UI
//     function updateToggleIcon(el, theme) {
//         if (!el) return;
//         el.textContent = theme === 'dark' ? '☀️' : '🌙';
//         el.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
//         el.title = theme === 'dark' ? 'الوضع الداكن مفعل — اضغط للعودة للفاتح' : 'الوضع الفاتح مفعل — اضغط للتبديل للداكن';
//     }

//     updateToggleIcon(themeToggle, initialTheme);

//     if (themeToggle) {
//         themeToggle.addEventListener('click', () => {
//             const current = document.documentElement.getAttribute('data-theme') || 'light';
//             const next = current === 'dark' ? 'light' : 'dark';
//             document.documentElement.setAttribute('data-theme', next);
//             localStorage.setItem('theme', next);
//             updateToggleIcon(themeToggle, next);
//         });

//         // allow keyboard toggle (Enter / Space)
//         themeToggle.addEventListener('keydown', (e) => {
//             if (e.key === 'Enter' || e.key === ' ') {
//                 e.preventDefault();
//                 themeToggle.click();
//             }
//         });
//         // make it focusable if not already
//         if (!themeToggle.hasAttribute('tabindex')) themeToggle.setAttribute('tabindex', '0');
//     }
// });

// // document.querySelector('.menu-icon').addEventListener('click', () => {
// //     alert('تم الضغط على القائمة!');
// //   });
  
// //   document.querySelector('.search-icon').addEventListener('click', () => {
// //     alert('تم الضغط على البحث!');
// //   });
  
// //   document.querySelector('.cart-icon').addEventListener('click', () => {
// //     alert('تم فتح سلة التسوق!');
// //   });
// // Simple script to handle color option selection for all products
// const colorCircles = document.querySelectorAll('.color-circle');

// colorCircles.forEach(circle => {
//     circle.addEventListener('click', (e) => {
//         const siblings = e.target.parentElement.querySelectorAll('.color-circle');
//         siblings.forEach(sib => sib.classList.remove('selected'));
//         e.target.classList.add('selected');
//     });
// });

// // Pagination dots interaction (optional - can extend for carousel)
// const dots = document.querySelectorAll('.dot');
// dots.forEach(dot => {
//   dot.addEventListener('click', (e) => {
//     dots.forEach(d => d.classList.remove('active'));
//     e.target.classList.add('active');
//   });
// });

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Load saved theme
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeToggle.textContent = '🌙';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggle.textContent = '☀️';
        }
    });

    // 2. Cart Counter Logic
    let count = 0;
    const countDisplay = document.getElementById('cart-count');
    const addButtons = document.querySelectorAll('.add-to-cart');

    addButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            count++;
            countDisplay.textContent = count;
            const name = btn.getAttribute('data-name');
            alert(`Success! ${name} has been added to your cart.`);
        });
    });

    // 3. Search Interaction
    document.getElementById('search-btn').addEventListener('click', () => {
        const query = prompt("Search our store:");
        if (query) alert(`Finding results for: ${query}`);
    });

    // 4. View Product Interaction
    document.querySelectorAll('.view-product').forEach(btn => {
        btn.addEventListener('click', () => {
            alert("This feature will open a product quick-view modal soon!");
        });
    });

    // 5. Color Selection Interaction
    const circles = document.querySelectorAll('.color-circle');
    circles.forEach(c => {
        c.addEventListener('click', (e) => {
            const siblings = e.target.parentElement.querySelectorAll('.color-circle');
            siblings.forEach(s => s.classList.remove('selected'));
            e.target.classList.add('selected');
        });
    });
});
// عند انتهاء تحميل الصفحة
window.addEventListener('load', function() {
    // مدة العرض بالميلي ثانية
    setTimeout(() => {
        // إخفاء اللودر
        document.getElementById('loader').style.display = 'none';
        // إظهار المحتوى
        document.getElementById('content').style.display = 'block';
    }, 3000); // 3 ثواني
});
// مثال بسيط لإضافة تفاعل بسيط للتبويبات
const tabs = document.querySelectorAll('.nav-tabs li');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    // يمكن إضافة كود لتغير المحتوى بناء على التبويب هنا
  });
});
// Change selected size button and update size text
const sizeButtons = document.querySelectorAll('.size-btn');
const selectedSize = document.querySelector('.selected-size');

sizeButtons.forEach(button => {
    button.addEventListener('click', () => {
        sizeButtons.forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
        selectedSize.textContent = button.textContent;
    });
});