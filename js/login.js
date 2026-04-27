let currentRole = null;
let currentLang = 'en';

// 7. Language Translation Dictionary
const translations = {
    en: {
        pageTitle: "Welcome to FarmDirect",
        pageSubtitle: "Join our community of farmers and buyers directly connecting for better trade.",
        roleFarmerText: "I'm a Farmer",
        roleFarmerDesc: "Sell your produce directly to buyers.",
        roleBuyerText: "I'm a Buyer",
        roleBuyerDesc: "Source fresh produce directly from farms.",
        buyerSubRoleText: "What type of buyer are you?",
        subRoleHotel: "Hotel",
        subRoleRestaurant: "Restaurant",
        subRoleWholesaler: "Wholesaler",
        subRoleIndividual: "Individual",
        loginTab: "Login",
        signupTab: "Sign Up",
        lblLoginPhone: "Phone Number",
        loginPhonePlaceholder: "Enter 10-digit number",
        btnSendOtp: "Send OTP",
        lblLoginOTP: "Enter 4-digit OTP",
        btnVerifyLogin: "Verify & Login",
        lblSignupName: "Full Name",
        signupNamePlaceholder: "Enter your full name",
        lblSignupPhone: "Phone Number",
        lblSignupBusiness: "Business Name (Optional)",
        signupBusinessPlaceholder: "E.g. Taj Hotel, Green Grocers",
        lblSignupLocation: "Village / District",
        optSelectLocation: "Select your location",
        btnSignup: "Create Account",
        otpSentMsg: "<i class='fa-solid fa-check-circle me-1'></i> OTP sent to your phone! (Use 1234 for demo)",
        phoneError: "Please enter a valid 10-digit number",
        otpError: "OTP cannot be empty and must be 4 digits",
        nameError: "Name is required",
        locationError: "Please select a location"
    },
    mr: {
        pageTitle: "फार्मडायरेक्ट मध्ये आपले स्वागत आहे",
        pageSubtitle: "शेतकरी आणि खरेदीदारांच्या आमच्या समुदायात सामील व्हा.",
        roleFarmerText: "मी शेतकरी आहे",
        roleFarmerDesc: "तुमचे उत्पादन थेट खरेदीदारांना विका.",
        roleBuyerText: "मी खरेदीदार आहे",
        roleBuyerDesc: "थेट शेतातून ताजे उत्पादन मिळवा.",
        buyerSubRoleText: "तुम्ही कोणत्या प्रकारचे खरेदीदार आहात?",
        subRoleHotel: "हॉटेल",
        subRoleRestaurant: "रेस्टॉरंट",
        subRoleWholesaler: "घाऊक विक्रेता",
        subRoleIndividual: "वैयक्तिक",
        loginTab: "लॉगिन",
        signupTab: "साइन अप",
        lblLoginPhone: "फोन नंबर",
        loginPhonePlaceholder: "१०-अंकी नंबर प्रविष्ट करा",
        btnSendOtp: "OTP पाठवा",
        lblLoginOTP: "४-अंकी OTP प्रविष्ट करा",
        btnVerifyLogin: "पडताळणी करा आणि लॉगिन करा",
        lblSignupName: "पूर्ण नाव",
        signupNamePlaceholder: "तुमचे पूर्ण नाव प्रविष्ट करा",
        lblSignupPhone: "फोन नंबर",
        lblSignupBusiness: "व्यवसायाचे नाव (ऐच्छिक)",
        signupBusinessPlaceholder: "उदा. ताज हॉटेल",
        lblSignupLocation: "गाव / जिल्हा",
        optSelectLocation: "तुमचे स्थान निवडा",
        btnSignup: "खाते तयार करा",
        otpSentMsg: "<i class='fa-solid fa-check-circle me-1'></i> OTP तुमच्या फोनवर पाठवला आहे! (डेमोसाठी 1234 वापरा)",
        phoneError: "कृपया वैध १०-अंकी नंबर प्रविष्ट करा",
        otpError: "OTP रिक्त असू शकत नाही आणि ४ अंकी असणे आवश्यक आहे",
        nameError: "नाव आवश्यक आहे",
        locationError: "कृपया स्थान निवडा"
    }
};

function selectRole(role) {
    currentRole = role;
    
    // Highlight selected card
    document.getElementById('roleFarmer').classList.remove('selected');
    document.getElementById('roleBuyer').classList.remove('selected');
    
    if (role === 'farmer') {
        document.getElementById('roleFarmer').classList.add('selected');
        document.getElementById('buyerSubRoles').classList.add('d-none');
        document.getElementById('businessNameGroup').classList.add('d-none');
    } else {
        document.getElementById('roleBuyer').classList.add('selected');
        document.getElementById('buyerSubRoles').classList.remove('d-none');
        document.getElementById('buyerSubRoles').classList.add('visible');
        document.getElementById('businessNameGroup').classList.remove('d-none');
    }
    
    // Show form container with animation
    const formContainer = document.getElementById('formContainer');
    formContainer.classList.remove('d-none');
    // Trigger reflow to restart animation if needed
    void formContainer.offsetWidth;
    formContainer.classList.add('visible');
    
    // Scroll to form smoothly
    setTimeout(() => {
        formContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

function sendOtp() {
    const phone = document.getElementById('loginPhone').value;
    const error = document.getElementById('loginPhoneError');
    
    if (!phone || phone.length !== 10 || isNaN(phone)) {
        error.classList.remove('d-none');
        return;
    }
    
    error.classList.add('d-none');
    document.getElementById('loginPhone').readOnly = true;
    document.getElementById('btnSendOtp').classList.add('d-none');
    
    const otpGroup = document.getElementById('otpGroup');
    otpGroup.classList.remove('d-none');
    
    document.getElementById('btnVerifyLogin').classList.remove('d-none');
    
    // Focus on OTP input
    setTimeout(() => {
        document.getElementById('loginOtp').focus();
    }, 100);
}

function handleLogin(e) {
    e.preventDefault();
    const otp = document.getElementById('loginOtp').value;
    const error = document.getElementById('loginOtpError');
    
    if (!otp || otp.length !== 4 || isNaN(otp)) {
        error.classList.remove('d-none');
        return;
    }
    
    error.classList.add('d-none');
    
    // Fake login success
    const btn = document.getElementById('btnVerifyLogin');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Verifying...';
    btn.disabled = true;
    
    setTimeout(() => {
        persistSelectedBuyerRole();
        alert('Login Successful!');
        window.location.href = currentRole === 'farmer' ? 'farmer-dashboard.html' : 'buyer-dashboard.html';
    }, 800);
}

function handleSignup(e) {
    e.preventDefault();
    let isValid = true;
    
    const name = document.getElementById('signupName').value;
    const nameError = document.getElementById('signupNameError');
    if (!name.trim()) {
        nameError.classList.remove('d-none');
        isValid = false;
    } else {
        nameError.classList.add('d-none');
    }
    
    const phone = document.getElementById('signupPhone').value;
    const phoneError = document.getElementById('signupPhoneError');
    if (!phone || phone.length !== 10 || isNaN(phone)) {
        phoneError.classList.remove('d-none');
        isValid = false;
    } else {
        phoneError.classList.add('d-none');
    }
    
    const location = document.getElementById('signupLocation').value;
    const locationError = document.getElementById('signupLocationError');
    if (!location) {
        locationError.classList.remove('d-none');
        isValid = false;
    } else {
        locationError.classList.add('d-none');
    }
    
    if (isValid) {
        const btn = document.getElementById('btnSignup');
        btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Creating Account...';
        btn.disabled = true;
        
        setTimeout(() => {
            persistSelectedBuyerRole();
            alert('Account Created Successfully!');
            window.location.href = currentRole === 'farmer' ? 'farmer-dashboard.html' : 'buyer-dashboard.html';
        }, 800);
    }
}

function persistSelectedBuyerRole() {
    if (currentRole !== 'buyer') return;

    const checked = document.querySelector('input[name="btnradio"]:checked');
    const label = checked ? document.querySelector(`label[for="${checked.id}"]`) : null;
    const labelText = label ? label.textContent.trim().toLowerCase() : 'hotel';
    const normalized = labelText.includes('wholesaler') ? 'wholesaler'
        : labelText.includes('individual') ? 'consumer'
        : labelText.includes('restaurant') ? 'restaurant'
        : 'hotel';

    localStorage.setItem('farmdirectBuyerRole', normalized);
}

// Language Toggle Logic
const loginLangToggle = document.getElementById('langToggle');
if (loginLangToggle) {
loginLangToggle.addEventListener('click', function() {
    currentLang = currentLang === 'en' ? 'mr' : 'en';
    const t = translations[currentLang];
    
    // Update texts
    document.getElementById('pageTitle').innerText = t.pageTitle;
    document.getElementById('pageSubtitle').innerText = t.pageSubtitle;
    document.getElementById('roleFarmerText').innerText = t.roleFarmerText;
    document.getElementById('roleFarmerDesc').innerText = t.roleFarmerDesc;
    document.getElementById('roleBuyerText').innerText = t.roleBuyerText;
    document.getElementById('roleBuyerDesc').innerText = t.roleBuyerDesc;
    document.getElementById('buyerSubRoleText').innerText = t.buyerSubRoleText;
    document.getElementById('subRoleHotel').innerText = t.subRoleHotel;
    document.getElementById('subRoleRestaurant').innerText = t.subRoleRestaurant;
    document.getElementById('subRoleWholesaler').innerText = t.subRoleWholesaler;
    document.getElementById('subRoleIndividual').innerText = t.subRoleIndividual;
    document.getElementById('login-tab').innerText = t.loginTab;
    document.getElementById('signup-tab').innerText = t.signupTab;
    document.getElementById('lblLoginPhone').innerText = t.lblLoginPhone;
    document.getElementById('loginPhone').placeholder = t.loginPhonePlaceholder;
    document.getElementById('btnSendOtp').innerText = t.btnSendOtp;
    document.getElementById('lblLoginOTP').innerText = t.lblLoginOTP;
    document.getElementById('btnVerifyLogin').innerText = t.btnVerifyLogin;
    document.getElementById('lblSignupName').innerText = t.lblSignupName;
    document.getElementById('signupName').placeholder = t.signupNamePlaceholder;
    document.getElementById('lblSignupPhone').innerText = t.lblSignupPhone;
    document.getElementById('lblSignupBusiness').innerText = t.lblSignupBusiness;
    document.getElementById('signupBusiness').placeholder = t.signupBusinessPlaceholder;
    document.getElementById('lblSignupLocation').innerText = t.lblSignupLocation;
    document.getElementById('optSelectLocation').innerText = t.optSelectLocation;
    document.getElementById('btnSignup').innerText = t.btnSignup;
    document.getElementById('otpSentMsg').innerHTML = t.otpSentMsg;
    
    // Error messages
    document.getElementById('loginPhoneError').innerText = t.phoneError;
    document.getElementById('loginOtpError').innerText = t.otpError;
    document.getElementById('signupNameError').innerText = t.nameError;
    document.getElementById('signupPhoneError').innerText = t.phoneError;
    document.getElementById('signupLocationError').innerText = t.locationError;
});
}

// Numeric only input for phone and OTP
document.getElementById('loginPhone').addEventListener('input', function(e) {
    this.value = this.value.replace(/[^0-9]/g, '');
});
document.getElementById('loginOtp').addEventListener('input', function(e) {
    this.value = this.value.replace(/[^0-9]/g, '');
});
document.getElementById('signupPhone').addEventListener('input', function(e) {
    this.value = this.value.replace(/[^0-9]/g, '');
});
