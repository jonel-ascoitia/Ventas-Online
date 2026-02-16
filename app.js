/* =========================================
   Product $Peru — App Logic
   Landing page: form, tracking, Supabase
   ========================================= */

// ---- Supabase Init ----
const SUPABASE_URL = 'https://nxnugwocchbamumievef.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im54bnVnd29jY2hiYW11bWlldmVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEyNTI3OTIsImV4cCI6MjA4NjgyODc5Mn0.mAj2Y1lrYfD4Lam-sPc1b3OALyJAg_PSWrEPPbrl_NQ';

let supabaseClient = null;

function getSupabase() {
  if (supabaseClient) return supabaseClient;
  try {
    // Check various possibilities for where the CDN might expose the library
    const lib = window.supabase || (window.Supabase && window.Supabase.createClient ? window.Supabase : null);
    if (lib && lib.createClient) {
      supabaseClient = lib.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    } else {
      console.error('Supabase library not found in window object.');
    }
  } catch (err) {
    console.error('Supabase init error:', err);
  }
  return supabaseClient;
}

// ---- Country List ----
const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia",
  "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium",
  "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria",
  "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad",
  "Chile", "China", "Colombia", "Comoros", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
  "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea",
  "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany",
  "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hungary",
  "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan",
  "Kazakhstan", "Kenya", "Kiribati", "Kosovo", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho",
  "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives",
  "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco",
  "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands",
  "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan",
  "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
  "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines",
  "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone",
  "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan",
  "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania",
  "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
  "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu",
  "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

// ---- DOM Ready ----
document.addEventListener('DOMContentLoaded', () => {
  initCountrySelect();
  initMobileMenu();
  initSmoothScroll();
  initScrollReveal();
  initForm();
  initPayButton();
});

// ---- Populate Country Dropdown ----
function initCountrySelect() {
  const select = document.getElementById('country');
  if (!select) return;
  const frag = document.createDocumentFragment();
  COUNTRIES.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    frag.appendChild(opt);
  });
  select.appendChild(frag);
}

// ---- Mobile Menu ----
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('mobileNav');
  const close = document.getElementById('mobileNavClose');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => nav.classList.add('active'));
  if (close) close.addEventListener('click', () => nav.classList.remove('active'));

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('active'));
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
      nav.classList.remove('active');
    }
  });
}

// ---- Smooth Scroll ----
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });
}

// ---- Scroll Reveal ----
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) {
    // Fallback: show all elements immediately
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ---- UTM & Tracking ----
function getTrackingData() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || null,
    utm_medium: params.get('utm_medium') || null,
    utm_campaign: params.get('utm_campaign') || null,
    referrer: document.referrer || null,
    user_agent: navigator.userAgent || null,
  };
}

// ---- Form Validation ----
function validateField(input) {
  let valid = true;

  if (input.required && !input.value.trim()) {
    valid = false;
  }

  if (input.type === 'email' && input.value.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    valid = emailRegex.test(input.value.trim());
  }

  if (valid) {
    input.classList.remove('error');
  } else {
    input.classList.add('error');
  }

  return valid;
}

// ---- Form Init ----
function initForm() {
  const form = document.getElementById('leadForm');
  if (!form) return;

  // Real-time validation on blur and input
  form.querySelectorAll('input, select').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    // 'input' event for text inputs
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validateField(input);
    });
    // 'change' event for selects (input event doesn't fire reliably on selects)
    if (input.tagName === 'SELECT') {
      input.addEventListener('change', () => validateField(input));
    }
  });

  form.addEventListener('submit', handleSubmit);
}

// ---- Form Submit ----
async function handleSubmit(e) {
  e.preventDefault();

  const form = e.target;
  const submitBtn = document.getElementById('submitBtn');

  // Honeypot check — keep it but make it transparent for "everyone"
  const honeypot = document.getElementById('website');
  if (honeypot && honeypot.value) {
    console.warn('Bot detected via honeypot.');
    // We let them think it worked or just ignore it
    return;
  }

  // Validate all required fields
  const fields = form.querySelectorAll('input[required], select[required]');
  let allValid = true;
  fields.forEach(field => {
    if (!validateField(field)) allValid = false;
  });

  if (!allValid) {
    showToast('Please fill in all required fields correctly.', 'error');
    // Scroll to first error field
    const firstError = form.querySelector('.error');
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstError.focus();
    }
    return;
  }

  // Rate limiting REMOVED to satisfy "permetta enviar datos a cualquiera" (permit sending data to anyone/everyone)
  // sessionSorage.setItem('lastLeadSubmit', Date.now().toString());

  // Check Supabase is available
  const sb = getSupabase();
  if (!sb) {
    showToast('System is initializing. Please wait 2 seconds and try again.', 'error');
    return;
  }

  // Disable button + loading state
  submitBtn.disabled = true;
  const origHTML = submitBtn.innerHTML;
  submitBtn.innerHTML = '<span class="spinner"></span> Processing...';

  // Gather data
  const tracking = getTrackingData();
  const leadData = {
    name: form.fullName.value.trim(),
    email: form.email.value.trim(),
    phone: form.whatsapp.value.trim() || null,
    country: form.country.value,
    product: form.product.value,
    utm_source: tracking.utm_source,
    utm_medium: tracking.utm_medium,
    utm_campaign: tracking.utm_campaign,
    referrer: tracking.referrer,
    user_agent: tracking.user_agent,
  };

  try {
    const { error } = await sb.from('leads').insert([leadData]);

    if (error) {
      console.error('Supabase insert error:', error);
      showToast('Database error: ' + error.message, 'error');
    } else {
      // Store info for future payment intent
      sessionStorage.setItem('lastLeadName', leadData.name);
      sessionStorage.setItem('lastLeadEmail', leadData.email);

      // Show Success UI
      const orderBody = document.getElementById('orderBody');
      const orderSuccess = document.getElementById('orderSuccess');
      const successName = document.getElementById('successName');

      if (orderBody && orderSuccess) {
        orderBody.style.display = 'none';
        orderSuccess.style.display = 'block';
        if (successName) successName.textContent = leadData.name;

        // Scroll to success card
        orderSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      showToast('🎉 Success! Order details captured.', 'success');
    }
  } catch (err) {
    console.error('Unexpected error:', err);
    showToast('Failed to connect to the database.', 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = origHTML;
  }
}

// ---- Pay Now (Stripe Placeholder) ----
function initPayButton() {
  const payBtn = document.getElementById('payNowBtn');
  if (!payBtn) return;

  payBtn.addEventListener('click', async () => {
    const sb = getSupabase();
    if (!sb) {
      showToast('Service re-initializing...', 'error');
      return;
    }

    // Get stored lead info
    const name = sessionStorage.getItem('lastLeadName') || 'Public Guest';
    const email = sessionStorage.getItem('lastLeadEmail') || 'guest@example.com';

    payBtn.disabled = true;
    const origHTML = payBtn.innerHTML;
    payBtn.innerHTML = '<span class="spinner"></span> Connecting...';

    try {
      // Record intended payment in Supabase
      const { error } = await sb.from('payments').insert([{
        customer_name: name,
        customer_email: email,
        amount: 89.00, // Placeholder
        status: 'pending'
      }]);

      if (error) console.error('Payment intent error:', error);

      showToast('💳 Redirecting to Secure Checkout...', 'success');

      setTimeout(() => {
        alert('Demo Mode: Thank you, ' + name + '! Your order is now tracked in the Dashboard.');
        payBtn.disabled = false;
        payBtn.innerHTML = origHTML;
      }, 1500);

    } catch (err) {
      console.error('Pay error:', err);
      payBtn.disabled = false;
      payBtn.innerHTML = origHTML;
    }
  });
}

// ---- Toast Notification ----
let toastTimer = null;
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) return;

  // Clear any existing timer
  if (toastTimer) clearTimeout(toastTimer);

  toast.textContent = message;
  toast.className = `toast toast-${type} show`;

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    toastTimer = null;
  }, 4500);
}
