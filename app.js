document.addEventListener('DOMContentLoaded', () => {
    // Language Toggle
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // Mobile Menu Toggle (Simplified for demo)
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if(menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            if(navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(255,255,255,0.95)';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';
            }
        });
    }

    // --- Scanner Logic ---
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const browseBtn = document.getElementById('browse-btn');
    
    const sampleBtns = document.querySelectorAll('.sample-btn');
    
    const placeholderState = document.getElementById('placeholder-state');
    const previewContainer = document.getElementById('preview-container');
    const previewImage = document.getElementById('preview-image');
    const scanOverlay = document.getElementById('scan-overlay');
    const resultCard = document.getElementById('result-card');

    // Disease Database (Mock)
    const diseaseData = {
        healthy: {
            name: "Sog'lom (Kasallik aniqlanmadi)",
            confidence: 99,
            risk: "low",
            riskText: "Xavfsiz",
            organic: "Maxsus davolash talab etilmaydi. Odatiy parvarishni davom ettiring.",
            chemical: "Profilaktika maqsadida fungitsidlar bilan yengil ishlov berish mumkin."
        },
        alternaria: {
            name: "Alternarioz (Sariq dog'lik)",
            confidence: 94,
            risk: "high",
            riskText: "Yuqori Xavf",
            organic: "Mis asosidagi biologik preparatlar purkash, kasallangan barglarni kesib tashlash.",
            chemical: "Skor, Kvadris yoki shunga o'xshash tizimli fungitsidlarni qo'llash tavsiya etiladi."
        },
        mildew: {
            name: "Un-shudring (Powdery Mildew)",
            confidence: 91,
            risk: "medium",
            riskText: "O'rta Xavf",
            organic: "Oltingugurt asosidagi kukunlar, sut zardobi eritmasini ishlatish. Havo aylanishini yaxshilash.",
            chemical: "Topaz, Tiovit Djet yoki shunga o'xshash maxsus fungitsidlar bilan ishlov berish."
        },
        unknown: {
            name: "Tahlil qilingan rasm (Tavsiya talab qilinadi)",
            confidence: 82,
            risk: "medium",
            riskText: "Kuzatuv",
            organic: "Barglarni toza suv va sovun eritmasi bilan yuvib ko'rish. Kuzatuvni davom ettirish.",
            chemical: "Keng spektrli fungitsid bilan profilaktik ishlov berish."
        }
    };

    // Drag and Drop Events
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.add('dragover'), false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.remove('dragover'), false);
    });

    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    });

    // Click to upload
    browseBtn.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', function() {
        handleFiles(this.files);
    });

    function handleFiles(files) {
        if (files.length > 0) {
            const file = files[0];
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    startScan(e.target.result, 'unknown');
                };
                reader.readAsDataURL(file);
            } else {
                alert("Iltimos, faqat rasm faylini yuklang!");
            }
        }
    }

    // Sample Image Click
    sampleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const imgSrc = btn.getAttribute('data-img');
            const type = btn.getAttribute('data-type');
            startScan(imgSrc, type);
        });
    });

    function startScan(imageSource, diseaseKey) {
        // UI Reset & Setup
        placeholderState.classList.add('hidden');
        previewContainer.classList.remove('hidden');
        resultCard.classList.add('hidden');
        
        previewImage.src = imageSource;
        scanOverlay.classList.remove('hidden');
        
        // Scroll to scanner results on mobile
        if(window.innerWidth < 992) {
            document.getElementById('scan-display').scrollIntoView({behavior: 'smooth', block: 'center'});
        }

        // Simulate AI Processing time (2.5 seconds)
        setTimeout(() => {
            finishScan(diseaseKey);
        }, 2500);
    }

    function finishScan(diseaseKey) {
        scanOverlay.classList.add('hidden');
        
        const data = diseaseData[diseaseKey] || diseaseData['unknown'];
        
        // Update DOM
        document.getElementById('disease-name').textContent = data.name;
        
        const badge = document.getElementById('risk-badge');
        badge.textContent = data.riskText;
        badge.className = 'risk-badge risk-' + data.risk;
        
        document.getElementById('confidence-value').textContent = data.confidence + '%';
        
        // Animate progress bar
        const fill = document.getElementById('confidence-fill');
        fill.style.width = '0%';
        
        document.getElementById('organic-text').textContent = data.organic;
        document.getElementById('chemical-text').textContent = data.chemical;
        
        resultCard.classList.remove('hidden');
        
        // Trigger reflow for animation
        void fill.offsetWidth;
        fill.style.width = data.confidence + '%';
    }
    
    // Header Scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
});
