// ========================
// Step 1: Access all necessary DOM elements
// ========================
const steps = Array.from(document.querySelectorAll('.form-step')); 
const nextBtn = document.getElementById('nextBtn'); 
const prevBtn = document.getElementById('prevBtn'); 
const progressBar = document.getElementById('progressBar'); 
const addEduBtn = document.getElementById('addEduBtn'); 
const clearEduBtn = document.getElementById('clearEduBtn'); 
const educationContainer = document.getElementById('educationContainer'); 
const eduSummary = document.getElementById('eduSummary'); 
const photoInput = document.getElementById('photoInput'); 
const signInput = document.getElementById('signInput'); 
const docInput = document.getElementById('docInput'); 
const photoPreview = document.getElementById('photoPreview'); 
const signPreview = document.getElementById('signPreview');
const docList = document.getElementById('docList'); 
const previewCard = document.getElementById('previewCard'); 
const ackCheck = document.getElementById('ackCheck'); 
const submitBtn = document.getElementById('submitBtn');
const downloadPdfBtn = document.getElementById('downloadPdfBtn'); 
const form = document.getElementById('appForm'); 

// ========================
// Step 2: Initialize variables
// ========================


let currentStep = 0; // Tracks the current step in wizard
let educationRecords = []; // Array to store education records
let files = { photo: null, signature: null, doc: null }; // Object to store uploaded files

// ========================
// Step 3: Show specific step & update progress
// ========================
function showStep(index) {


  // Toggle 'active' class for the current step
  steps.forEach((s, i) => s.classList.toggle('active', i === index));

  // Update progress bar width and text
  const pct = Math.round(((index + 1) / steps.length) * 100);
  progressBar.style.width = pct + '%';
  progressBar.textContent = `Step ${index + 1} / ${steps.length}`;

  // Hide previous button on first step
  prevBtn.style.display = index === 0 ? 'none' : 'inline-block';

  // Change next button text on last step
  nextBtn.textContent = index === steps.length - 1 ? 'Completed !' : 'Next';
}

// ========================
// Step 4: Handle navigation buttons
// ========================
nextBtn.addEventListener('click', () => {
  if (!validateStep(currentStep)) return; // Validate current step
  if (currentStep < steps.length - 1) {
    currentStep++;
    showStep(currentStep);
    if (currentStep === steps.length - 1) buildPreview(); // Build preview on last step
  }
});

prevBtn.addEventListener('click', () => {
  if (currentStep > 0) {
    currentStep--;
    showStep(currentStep);
  }
});

// Show first step on page load
showStep(currentStep);

// ========================
// Step 5: Validators for each step
// ========================
const validators = {
  0: function step0() { // Step 1 validation Personal information of student.
    const name = form.querySelector('#fullName');
    const email = form.querySelector('#email');
    const age = form.querySelector('#age');
    const contact = form.querySelector('#contact'); 
    let valid = true;

    // Check for empty fields
    [name, email, age, contact].forEach((input) => {
      if (!input.value.trim()) {
        input.classList.add('is-invalid'); // Show error
        valid = false;
      } else input.classList.remove('is-invalid'); // Remove error
    });

    //  Email format validation
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.classList.add('is-invalid');
      valid = false;
    }

    return valid;
  },
  1: () => educationRecords.length > 0, // Step 2 validation: at least 1 education record
  2: () => files.photo && files.signature && files.doc, // Step 3 validation: all files uploaded
  3: () => ackCheck.checked, // Step 4 validation: acknowledgement checked
};

// ========================
// Step 6: Validate current step
// ========================
function validateStep(index) {
  return validators[index] ? validators[index]() : true;
}

// ========================
// Step 7: Add & Clear Education Records
// ========================
addEduBtn.addEventListener('click', () => {
  const school = document.querySelector('#school').value.trim();
  const degree = document.querySelector('#degree').value.trim();
  const year = document.querySelector('#year').value.trim();

  if (!school || !degree || !year) return alert('Please fill all fields.');

  educationRecords.push({ school, degree, year });
  updateEduSummary();
});

clearEduBtn.addEventListener('click', () => {
  educationRecords = [];
  updateEduSummary();
});

// Update education summary in DOM
function updateEduSummary() {
  eduSummary.innerHTML = '';
  educationRecords.forEach((r, i) => {
    const div = document.createElement('div');
    div.className = 'edu-item';
    div.textContent = `${i + 1}. ${r.school} - ${r.degree} (${r.year})`;
    eduSummary.appendChild(div);
  });
}

// ========================
// Step 8: Handle file uploads
// ========================
photoInput.addEventListener('change', (e) => handleFile(e, 'photo', photoPreview));
signInput.addEventListener('change', (e) => handleFile(e, 'signature', signPreview));
docInput.addEventListener('change', (e) => handleFile(e, 'doc', docList));

function handleFile(e, type, previewEl) {
  const file = e.target.files[0];
  if (!file) return;

  files[type] = file; 

  if (type === 'photo' || type === 'signature') {
    // Show image preview
    const reader = new FileReader();
    reader.onload = () => (previewEl.src = reader.result);
    reader.readAsDataURL(file);
  } else if (type === 'doc') {
    previewEl.textContent = file.name; 
  }
}

// ========================
// Step 9: Build preview document
// ========================
function buildPreview() {
  previewCard.innerHTML = `
    <div  style="background: #ffffff; border-radius: 1rem; font-family: 'Times New Roman', serif;">

      <!-- Header -->
      <div class="text-center mb-3">
        <h2 class="text-dark fw-bold mb-1">Student Application</h2>
        <small class="text-muted">Official Preview Document</small>
      </div>

      <hr>

      <!-- Personal Info -->
      <div class="mb-4">
        <h5 class="text-secondary mb-2">Personal Information</h5>
        <div class="table-responsive">
          <table class="table table-borderless mb-0">
            <tr><th style="width: 30%;">Name:</th><td>${form.fullName.value}</td></tr>
            <tr><th>Email:</th><td>${form.email.value}</td></tr>
            <tr><th>Age:</th><td>${form.age.value}</td></tr>
            <tr><th>Gender:</th><td>${form.gender.value || 'N/A'}</td></tr>
            <tr><th>Contact:</th><td>${form.contact.value || 'N/A'}</td></tr>
          </table>
        </div>
      </div>

      <hr>

      <!-- Education -->
      <div class="mb-4">
        <h5 class="text-secondary mb-2">Education</h5>
        <div class="table-responsive">
          <table class="table table-striped table-bordered mb-0">
            <thead class="table-light">
              <tr>
                <th>#</th>
                <th>School / College</th>
                <th>Degree / Course</th>
                <th>Year</th>
              </tr>
            </thead>
            <tbody>
              ${educationRecords.length 
                ? educationRecords.map((r, i) => `
                    <tr>
                      <td>${i + 1}</td>
                      <td>${r.school}</td>
                      <td>${r.degree}</td>
                      <td>${r.year}</td>
                    </tr>`).join('')
                : '<tr><td colspan="4" class="text-center text-muted">No education records added</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </div>

      <hr>

      <!-- Uploaded Files -->
      <div class="mb-4">
        <h5 class="text-secondary mb-2">Uploaded Files</h5>
        <div class="d-flex flex-wrap gap-3">
          <div class="text-center" style="min-width: 100px;">
            <p class="mb-1"><strong>Photo:</strong></p>
            ${files.photo ? `<img src="${URL.createObjectURL(files.photo)}" class="img-fluid rounded" style="max-width:100px; height:auto; border:1px solid #ccc;">` : 'N/A'}
          </div>
          <div class="text-center" style="min-width: 100px;">
            <p class="mb-1"><strong>Signature:</strong></p>
            ${files.signature ? `<img src="${URL.createObjectURL(files.signature)}" class="img-fluid rounded" style="max-width:100px; height:auto; border:1px solid #ccc;">` : 'N/A'}
          </div>
          <div class="text-center" style="min-width: 100px;">
            <p class="mb-1"><strong>Document:</strong></p>
            <p class="text-truncate" style="max-width:120px;">${files.doc?.name || 'N/A'}</p>
          </div>
        </div>
      </div>

      <hr>

      <!-- Footer -->
      <div class="text-end mt-3">
        <small class="text-muted">Generated on: ${new Date().toLocaleDateString()}</small>
      </div>
    </div>
  `;
}


// ========================
// Step 10: Download preview as PDF
// ========================
downloadPdfBtn.addEventListener('click', () => {
  const { jsPDF } = window.jspdf;
  html2canvas(previewCard).then(canvas => {
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF();
    pdf.addImage(imgData, 'PNG', 10, 10, 190, 0);
    pdf.save('student_application.pdf');
  });
});

// ========================
// Step 11: Submit form
// ========================
submitBtn.addEventListener('click', (e) => {
  e.preventDefault();

  //  here we check acknowledgement is checked or not
  if (!ackCheck.checked) return alert('Please acknowledge before submitting.');

  // Success alert
  alert('Form submitted successfully!');

  // Reset form and data
  form.reset();
  educationRecords = [];
  files = { photo: null, signature: null, doc: null };
  updateEduSummary();
  showStep(0); // Go back to first step
});
