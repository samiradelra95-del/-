// الأذكار المطلوبة
const adhkari = [
    "سبحان الله",
    "الحمد لله",
    "لا إله إلا الله",
    "الله أكبر",
    "ولا حول ولا قوة إلا بالله العلي العظيم",
    "أستغفر الله العظيم وأتوب إليه"
];

let count = 0;
let currentDhikrIndex = 0;

const counterDisplay = document.getElementById('counter');
const dhikrDisplay = document.getElementById('dhikr-display');
const tapBtn = document.getElementById('tap-btn');
const nextBtn = document.getElementById('next-dhikr');
const resetBtn = document.getElementById('reset-btn');

// وظيفة التسبيح
tapBtn.addEventListener('click', () => {
    count++;
    counterDisplay.innerText = count;
    
    // اهتزاز بسيط (يعمل على الهواتف)
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }

    // تغيير الذكر تلقائياً كل 33 مرة
    if (count % 33 === 0) {
        changeDhikr();
    }
});

// وظيفة تغيير الذكر
function changeDhikr() {
    currentDhikrIndex = (currentDhikrIndex + 1) % adhkari.length;
    dhikrDisplay.innerText = adhkari[currentDhikrIndex];
    
    // تأثير وميض عند تغيير الذكر
    dhikrDisplay.style.opacity = 0;
    setTimeout(() => dhikrDisplay.style.opacity = 1, 100);
}

// زر الذكر التالي
nextBtn.addEventListener('click', changeDhikr);

// زر التصفير
resetBtn.addEventListener('click', () => {
    if (confirm('هل تريد تصفير العداد؟')) {
        count = 0;
        counterDisplay.innerText = count;
    }
});