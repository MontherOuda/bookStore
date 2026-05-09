// 1. هنحدد كل العناصر اللي واخدة كلاس reveal عشان نراقبها
const section =document.querySelectorAll('.reveal');
// 2. هننشئ "المراقب" (Observer)
const observer = new IntersectionObserver((entries)=> {
   entries.forEach(entry =>{
    if (entry.isIntersecting){
        entry.target.classList.add('active');// ضيف كلاس الظهور
    }
   }); 
},{threshold:0.1}  ); 

// 3. هنقول للمراقب: ابدأ راقب كل سكشن من اللي حددناهم
section.forEach(section =>{
    observer.observe(section);
});



// dark mood toggel
// 1. التعريفات
const themeBtn = document.getElementById('darkModeToggle'); // تأكد من الإملاء هنا وفي الـ HTML
const htmlTag = document.documentElement;

// 2. فحص الذاكرة فور تشغيل الصفحة (قبل أي ضغطة زر)
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    htmlTag.setAttribute('data-bs-theme', savedTheme);
    // تحديث شكل الأيقونة لتطابق الثيم المحفوظ
    themeBtn.innerHTML = savedTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

// 3. مستمع حدث واحد فقط (Event Listener) للضغط
themeBtn.addEventListener('click', () => {
    // نقرأ الثيم الحالي (لو كان null نعتبره light)
    const currentTheme = htmlTag.getAttribute('data-bs-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    // أ) تطبيق التغيير على المتصفح
    htmlTag.setAttribute('data-bs-theme', newTheme);
    
    // ب) تغيير الأيقونة
    themeBtn.innerHTML = newTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';

    // ج) حفظ الاختيار في الذاكرة
    localStorage.setItem('theme', newTheme);
});



// 1. تحديد الزر
const backToTopBtn = document.getElementById('backToTop');

// 2. مراقبة التمرير (Scroll)
window.onscroll = () => {
    // إذا كانت المسافة المقطوعة من الأعلى أكبر من 400 بكسل
    if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
        backToTopBtn.style.display = "block"; // أظهر الزر
    } else {
        backToTopBtn.style.display = "none";  // أخفه
    }
};

// 3. برمجة الضغط على الزر للصعود
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth' // هذه الكلمة هي المسؤولة عن الصعود "بنعومة"
    });
});