const surahTemplates = {
    fatiha: `
        <div class="surah-card">
            <div class="surah-title-box">
                <h2 class="quran-heading">سورة الفاتحة</h2>
            </div>
            <div class="quran-words" aria-label="Surah Al-Fatiha words">
                <span class="quran-word" data-sura="fatiha" data-audio="basmala_1_1.mp3" onclick="playQuranWord(this)">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</span>
                <span class="ayah-end">١</span>
                    <span class="quran-word" data-sura="fatiha" data-audio="fatiha_1_5_7.mp3" onclick="playQuranWord(this)">ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ.</span>
                <span class="ayah-end">٢</span>
                <span class="quran-word" data-sura="fatiha" data-audio="fatiha_1_9.mp3" onclick="playQuranWord(this)">ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</span>
                <span class="ayah-end">٣</span>
                <span class="quran-word" data-sura="fatiha" data-audio="fatiha_1_11_12.mp3" onclick="playQuranWord(this)">مَٰلِكِ يَوۡمِ ٱلدِّينِ</span>
                <span class="ayah-end">٤</span>
                <span class="quran-word" data-sura="fatiha" data-audio="fatiha_1_14_20.mp3" onclick="playQuranWord(this)">إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ</span>
                <span class="ayah-end">٥</span>
                <span class="quran-word" data-sura="fatiha" data-audio="fatiha_1_22.mp3" onclick="playQuranWord(this)">ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ</span>
                <span class="ayah-end">٦</span>
                <span class="quran-word" data-sura="fatiha" data-audio="fatiha_1_24_26.mp3" onclick="playQuranWord(this)">صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ</span>
                <span class="quran-word" data-sura="fatiha" data-audio="fatiha_1_28_32.mp3" onclick="playQuranWord(this)">غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ</span>
                <span class="ayah-end">٧</span>
            </div>
            <div class="listen-wrap">
                <button class="listen-btn" type="button" data-sura="fatiha" data-audio="fatiha_full.mp3" onclick="playSurahAudio(this)">استماع</button>
            </div>
        </div>
    `,
    ikhlas: `
        <div class="surah-card">
            <div class="surah-title-box">
                <h2 class="quran-heading">سورة الإخلاص</h2>
            </div>
            <div class="quran-words" aria-label="Surah Al-Ikhlas words">
                <div class="surah-header-line keep-together">
                    <span class="quran-word" data-sura="ikhlas" data-audio="basmala_1_1.mp3" onclick="playQuranWord(this)">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</span>
                </div>
                <span class="quran-word" data-sura="ikhlas" data-audio="ikhlas_1_5.mp3" onclick="playQuranWord(this)">قُلۡ هُوَ ٱللَّهُ أَحَدٌ</span>
                <span class="ayah-end">١</span>
                <span class="quran-word" data-sura="ikhlas" data-audio="ikhlas_1_9.mp3" onclick="playQuranWord(this)">ٱللَّهُ ٱلصَّمَدُ</span>
                <span class="ayah-end">٢</span>
                <span class="quran-word" data-sura="ikhlas" data-audio="ikhlas_1_11.mp3" onclick="playQuranWord(this)">لَمۡ يَلِدۡ وََلَمۡ يُولَدۡ</span>
                <span class="ayah-end">٣</span>
                <span class="quran-word" data-sura="ikhlas" data-audio="ikhlas_1_15_18.mp3" onclick="playQuranWord(this)">وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدُۢ</span>
                <span class="ayah-end">٤</span>
            </div>
            <div class="listen-wrap">
                <button class="listen-btn" type="button" data-sura="ikhlas" data-audio="ikhlas_full.mp3" onclick="playSurahAudio(this)">استماع</button>
            </div>
        </div>
    `,
    falaq: `
        <div class="surah-card">
            <div class="surah-title-box">
                <h2 class="quran-heading">سورة الفلق</h2>
            </div>
            <div class="quran-words" aria-label="Surah Al-Falaq words">
                <div class="surah-header-line keep-together">
                    <span class="quran-word" data-sura="falaq" data-audio="basmala_1_1.mp3" onclick="playQuranWord(this)">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</span>
                </div>
                <span class="quran-word" data-sura="falaq" data-audio="falaq_1_5.mp3" onclick="playQuranWord(this)">قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ</span>
                <span class="ayah-end">١</span>
                <span class="quran-word" data-sura="falaq" data-audio="falaq_1_9.mp3" onclick="playQuranWord(this)">مِن شَرِّ مَا خَلَقَ</span>
                <span class="ayah-end">٢</span>
                <span class="quran-word" data-sura="falaq" data-audio="falaq_1_13_16.mp3" onclick="playQuranWord(this)">وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ</span>
                <span class="ayah-end">٣</span>
                <span class="quran-word" data-sura="falaq" data-audio="falaq_1_18_21.mp3" onclick="playQuranWord(this)">وَمِن شَرِّ ٱلنَّفَّٰثَٰتِ فِي ٱلۡعُقَدِ</span>
                <span class="ayah-end">٤</span>
                <span class="quran-word" data-sura="falaq" data-audio="falaq_1_23_25_26.mp3" onclick="playQuranWord(this)">وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ</span>
                <span class="ayah-end">٥</span>
            </div>
            <div class="listen-wrap">
                <button class="listen-btn" type="button" data-sura="falaq" data-audio="falaq_full.mp3" onclick="playSurahAudio(this)">استماع</button>
            </div>
        </div>
    `,
    nas: `
        <div class="surah-card">
            <div class="surah-title-box">
                <h2 class="quran-heading">سورة الناس</h2>
            </div>
            <div class="quran-words" aria-label="Surah An-Nas words">
                <div class="surah-header-line keep-together">
                    <span class="quran-word" data-sura="nas" data-audio="basmala_1_1.mp3" onclick="playQuranWord(this)">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</span>
                </div>
                <span class="quran-word" data-sura="nas" data-audio="nas_1_5_7.mp3" onclick="playQuranWord(this)">قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ</span>
                <span class="ayah-end">١</span>
                <span class="quran-word" data-sura="nas" data-audio="nas_1_9.mp3" onclick="playQuranWord(this)">مَلِكِ ٱلنَّاسِ</span>
                <span class="ayah-end">٢</span>
                <span class="quran-word" data-sura="nas" data-audio="nas_1_11.mp3" onclick="playQuranWord(this)">إِلَٰهِ ٱلنَّاسِ</span>
                <span class="ayah-end">٣</span>
                <span class="quran-word" data-sura="nas" data-audio="nas_1_13.mp3" onclick="playQuranWord(this)">مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ</span>
                <span class="ayah-end">٤</span>
                <span class="quran-word" data-sura="nas" data-audio="nas_1_17_19.mp3" onclick="playQuranWord(this)">ٱلَّذِي يُوَسۡوِسُ فِي صُدُورِ ٱلنَّاسِ</span>
                <span class="ayah-end">٥</span>
                <span class="quran-word" data-sura="nas" data-audio="nas_1_22.mp3" onclick="playQuranWord(this)">مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ</span>
                <span class="ayah-end">٦</span>
            </div>
            <div class="listen-wrap">
                <button class="listen-btn" type="button" data-sura="nas" data-audio="nas_full.mp3" onclick="playSurahAudio(this)">استماع</button>
            </div>
        </div>
    `
    ,kafirun: `
        <div class="surah-card">
            <div class="surah-title-box">
                <h2 class="quran-heading">سورة الكافرون</h2>
            </div>
            <div class="quran-words" aria-label="Surah Al-Kafirun words">
                <div class="surah-header-line keep-together">
                    <span class="quran-word" data-sura="kafirun" data-audio="basmala_1_1.mp3" onclick="playQuranWord(this)">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</span>
                </div>
                <span class="quran-word" data-sura="kafirun" data-audio="kafirun_1_2.mp3" onclick="playQuranWord(this)">قُلۡ يَٰٓأَيُّهَا ٱلۡكَٰفِرُونَ</span>
                <span class="ayah-end">١</span>
                <span class="quran-word" data-sura="kafirun" data-audio="kafirun_1_3.mp3" onclick="playQuranWord(this)">لَآ أَعۡبُدُ مَا تَعۡبُدُونَ</span>
                <span class="ayah-end">٢</span>
                <span class="quran-word" data-sura="kafirun" data-audio="kafirun_1_4.mp3" onclick="playQuranWord(this)">وَلَآ أَنتُمۡ عَٰبِدُونَ مَآ أَعۡبُدُ</span>
                <span class="ayah-end">٣</span>
                <span class="quran-word" data-sura="kafirun" data-audio="kafirun_1_5.mp3" onclick="playQuranWord(this)">وَلَآ أَنَا۠ عَابِدٞ مَّا عَبَدتُّمۡ</span>
                <span class="ayah-end">٤</span>
                <span class="quran-word" data-sura="kafirun" data-audio="kafirun_1_6.mp3" onclick="playQuranWord(this)">وَلَآ أَنتُمۡ عَٰبِدُونَ مَآ أَعۡبُدُ</span>
                <span class="ayah-end">٥</span>
                <span class="quran-word" data-sura="kafirun" data-audio="kafirun_1_7.mp3" onclick="playQuranWord(this)">لَكُمۡ دِينُكُمۡ وَلِيَ دِينِ</span>
                <span class="ayah-end">٦</span>
            </div>
            <div class="listen-wrap">
                <button class="listen-btn" type="button" data-sura="kafirun" data-audio="kafirun_full.mp3" onclick="playSurahAudio(this)">استماع</button>
            </div>
        </div>
    `,
    nasr: `
        <div class="surah-card">
            <div class="surah-title-box">
                <h2 class="quran-heading">سورة النصر</h2>
            </div>
            <div class="quran-words" aria-label="Surah An-Nasr words">
                <div class="surah-header-line keep-together">
                    <span class="quran-word" data-sura="nasr" data-audio="basmala_1_1.mp3" onclick="playQuranWord(this)">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</span>
                </div>
                <span class="quran-word" data-sura="nasr" data-audio="nasr_1_2.mp3" onclick="playQuranWord(this)">إِذَا جَآءَ نَصۡرُ ٱللَّهِ وَٱلۡفَتۡحُ</span>
                <span class="ayah-end">١</span>
                <span class="quran-word" data-sura="nasr" data-audio="nasr_1_3_3b.mp3" onclick="playQuranWord(this)">وَرَأَيۡتَ ٱلنَّاسَ يَدۡخُلُونَ فِي دِينِ ٱللَّهِ أَفۡوَاجٗا</span>
                <span class="ayah-end">٢</span>
                <span class="quran-word" data-sura="nasr" data-audio="nasr_1_4_4b.mp3" onclick="playQuranWord(this)">فَسَبِّحۡ بِحَمۡدِ رَبِّكَ وَٱسۡتَغۡفِرۡهُۚ</span>
                <span class="quran-word" data-sura="nasr" data-audio="nasr_1_4.mp3" onclick="playQuranWord(this)">إِنَّهُۥ كَانَ تَوَّابَۢا</span>
                <span class="ayah-end">٣</span>
            </div>
            <div class="listen-wrap">
                <button class="listen-btn" type="button" data-sura="nasr" data-audio="nasr_full.mp3" onclick="playSurahAudio(this)">استماع</button>
            </div>
        </div>
    `,
    masad: `
        <div class="surah-card">
            <div class="surah-title-box">
                <h2 class="quran-heading">سورة المسد</h2>
            </div>
            <div class="quran-words" aria-label="Surah Al-Masad words">
                <div class="surah-header-line keep-together">
                    <span class="quran-word" data-sura="masad" data-audio="basmala_1_1.mp3" onclick="playQuranWord(this)">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</span>
                </div>
                <span class="quran-word" data-sura="masad" data-audio="masad_1_2.mp3" onclick="playQuranWord(this)">تَبَّتۡ يَدَآ أَبِي لَهَبٖ وَتَبَّ</span>
                <span class="ayah-end">١</span>
                <span class="quran-word" data-sura="masad" data-audio="masad_1_3.mp3" onclick="playQuranWord(this)">مَآ أَغۡنَىٰ عَنۡهُ مَالُهُۥ وَمَا كَسَبَ</span>
                <span class="ayah-end">٢</span>
                <span class="quran-word" data-sura="masad" data-audio="masad_1_4.mp3" onclick="playQuranWord(this)">سَيَصۡلَىٰ نَارٗا ذَاتَ لَهَبٖ</span>
                <span class="ayah-end">٣</span>
                <span class="quran-word" data-sura="masad" data-audio="masad_1_5.mp3" onclick="playQuranWord(this)">وَٱمۡرَأَتُهُۥ حَمَّالَةَ ٱلۡحَطَبِ</span>
                <span class="ayah-end">٤</span>
                <span class="quran-word" data-sura="masad" data-audio="masad_1_6.mp3" onclick="playQuranWord(this)">فِي جِيدِهَا حَبۡلٞ مِّن مَّسَدِۭ</span>
                <span class="ayah-end">٥</span>
            </div>
            <div class="listen-wrap">
                <button class="listen-btn" type="button" data-sura="masad" data-audio="masad_full.mp3" onclick="playSurahAudio(this)">استماع</button>
            </div>
        </div>
    `
};

let activeAudio = null;

// --- Bilingual Support ---
const translations = {
    ar: {
        title: 'القرآن الكريم',
        subtitle: 'اختر السورة',
        back: 'العودة',
        footer: 'تطبيق مساعدك الأمين في تتبع القرآن الكريم أثناء الصلاة',
        surahs: {
            fatiha: 'سورة الفاتحة',
            nas: 'سورة الناس',
            falaq: 'سورة الفلق',
            ikhlas: 'سورة الإخلاص',
        }
    },
    en: {
        title: 'The Holy Quran',
        subtitle: 'Select - a - surah',
        back: 'Back',
        footer: 'Your Trustworthy Helper App to Follow the Quran During Prayer',
        surahs: {
            fatiha: 'Al-Fatiha',
            nas: 'An-Nas',
            falaq: 'Al-Falaq',
            ikhlas: 'Al-Ikhlas',
        }
    }
};

let currentLang = 'ar';

function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    // Set dir/lang first
    if (lang === 'ar') {
        document.documentElement.lang = 'ar';
        document.documentElement.dir = 'rtl';
    } else {
        document.documentElement.lang = 'en';
        document.documentElement.dir = 'ltr';
    }
    updateStaticTexts();
    // Force reflow on surah buttons to fix English spacing
    setTimeout(() => {
        document.querySelectorAll('.surah-btn').forEach(btn => {
            btn.style.display = 'none';
            // Force reflow
            void btn.offsetWidth;
            btn.style.display = '';
        });
        // Highlight active language button
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        const activeBtn = document.getElementById('lang-' + lang);
        if (activeBtn) activeBtn.classList.add('active');
    }, 0);
}

function updateStaticTexts() {
    const t = translations[currentLang];
    // Title
    const title = document.querySelector('.page-title');
    if (title) title.textContent = t.title;
    // Subtitle
    const subtitle = document.querySelector('.page-subtitle');
    if (subtitle) subtitle.textContent = t.subtitle;
    // Surah buttons
    const surahBtns = document.querySelectorAll('.surah-btn');
    const surahKeys = ['fatiha','nas','falaq','ikhlas'];
    surahBtns.forEach((btn, i) => {
        if (t.surahs[surahKeys[i]]) btn.textContent = t.surahs[surahKeys[i]];
    });
    // Back button
    const backBtn = document.querySelector('.back-btn');
    if (backBtn) backBtn.textContent = t.back;
    // Footer text
    const footerText = document.getElementById('footer-text');
    if (footerText) footerText.textContent = t.footer;
}

// Set initial language on load
window.addEventListener('DOMContentLoaded', () => {
    updateStaticTexts();
    // Highlight initial language button
    const activeBtn = document.getElementById('lang-' + currentLang);
    if (activeBtn) activeBtn.classList.add('active');
    
    // Handle hardware back button with Capacitor
    handleCapacitorBackButton();
});

// Handle Capacitor back button
async function handleCapacitorBackButton() {
    try {
        // Check if @capacitor/app is available
        if (typeof window !== 'undefined' && window.Capacitor) {
            const { App } = window.Capacitor.Plugins;
            if (App && App.addListener) {
                App.addListener('backButton', async () => {
                    // Check if we're viewing a surah
                    const surahView = document.getElementById('surah-view');
                    if (surahView && !surahView.classList.contains('hidden')) {
                        // Go back to home screen
                        goHome();
                    } else {
                        // No page to go back to, exit app
                        await App.exitApp();
                    }
                });
            }
        }
    } catch (e) {
        console.log('Capacitor App plugin not available or error:', e);
    }
}

function openSurah(surahName) {
    const list = document.getElementById('surah-list');
    const view = document.getElementById('surah-view');
    const container = document.getElementById('surah-container');
    const template = surahTemplates[surahName];

    if (!template) return;

    container.innerHTML = template;
    applyAlPrefixHighlight(container);
    list.classList.add('hidden');
    view.classList.remove('hidden');
}

function goHome() {
    const list = document.getElementById('surah-list');
    const view = document.getElementById('surah-view');
    
    // Stop audio immediately with timeout protection
    try {
        stopQuranWordAudio();
    } catch (e) {
        console.error('Error stopping audio:', e);
        // Force clear audio anyway
        if (activeAudio) {
            activeAudio = null;
        }
    }
    
    // Hide surah view, show list
    if (view) view.classList.add('hidden');
    if (list) list.classList.remove('hidden');
    
    // Scroll to top
    window.scrollTo(0, 0);
}

function stopQuranWordAudio() {
    if (!activeAudio) return;
    
    try {
        // Remove all event listeners to prevent hanging
        const audioClone = activeAudio.cloneNode(true);
        activeAudio.pause();
        activeAudio.currentTime = 0;
        activeAudio.onended = null;
        activeAudio.onerror = null;
        activeAudio = null;
    } catch (e) {
        console.error('Error in stopQuranWordAudio:', e);
        activeAudio = null;
    }

    // Clear UI immediately without waiting for audio
    document.querySelectorAll('.quran-word.playing, .quran-word.selected').forEach((word) => {
        word.classList.remove('playing', 'selected');
    });

    document.querySelectorAll('.listen-btn.playing').forEach((button) => {
        button.classList.remove('playing');
    });
}

function playQuranWord(element) {
    if (!element) return;
    const audioFile = element.getAttribute('data-audio');
    if (!audioFile) return;

    stopQuranWordAudio();
    document.querySelectorAll('.quran-word.selected').forEach((word) => {
        word.classList.remove('selected');
    });
    element.classList.add('selected');

    const sura = element.getAttribute('data-sura') || 'fatiha';
    const src = `audios/quran/${sura}/${audioFile}`;
    activeAudio = new Audio(src);
    activeAudio.preload = 'auto';
    element.classList.add('playing');

    activeAudio.play().catch(() => {
        element.classList.remove('playing');
        activeAudio = null;
    });

    activeAudio.onended = () => {
        element.classList.remove('playing');
        element.classList.remove('selected');
        activeAudio = null;
    };
    
    // Add error handler
    activeAudio.onerror = () => {
        element.classList.remove('playing');
        element.classList.remove('selected');
        activeAudio = null;
    };
}

function playSurahAudio(button) {
    if (!button) return;
    const audioFile = button.getAttribute('data-audio');
    const sura = button.getAttribute('data-sura');
    if (!audioFile || !sura) return;

    stopQuranWordAudio();
    const src = `audios/quran/${sura}/${audioFile}`;
    activeAudio = new Audio(src);
    button.classList.add('playing');

    activeAudio.play().catch(() => {
        button.classList.remove('playing');
        activeAudio = null;
    });

    activeAudio.onended = () => {
        button.classList.remove('playing');
        activeAudio = null;
    };
    
    // Add error handler
    activeAudio.onerror = () => {
        button.classList.remove('playing');
        activeAudio = null;
    };
}

function applyAlPrefixHighlight(root = document) {
    const alPrefixRegex = /(^|\s)([اأإٱ])([ًٌٍَُِّْ]?)ل([ًٌٍَُِّْ]?)/g;
    const allahTailRegex = /(لَّٰه|لّٰه|للّه|لله|لّٰه)/;

    root.querySelectorAll('.quran-word').forEach((word) => {
        if (word.dataset.alWrapped === 'true') return;
        const text = word.textContent;
        const replaced = text.replace(alPrefixRegex, (match, leadSpace, alif, alifHarakat, lamHarakat, offset) => {
            const rest = text.slice(offset + match.length);
            if (allahTailRegex.test(rest)) {
                return match;
            }
            const prefix = `${alif}${alifHarakat}ل${lamHarakat}`;
            return `${leadSpace || ''}<span class="al-prefix">${prefix}</span>`;
        });
        if (replaced === text) return;
        word.innerHTML = replaced;
        word.dataset.alWrapped = 'true';
    });
}

