const form = document.getElementById('supportForm');
const summary = document.getElementById('summary');
const autoResponse = document.getElementById('autoResponse');
const faqBtn = document.getElementById('faqBtn');
const faqOutput = document.getElementById('faqOutput');

const faqSuggestions = [
  {
    question: 'How can I become a volunteer?',
    answer: 'Select "Volunteer", share your availability, and our team will reach out with onboarding details.'
  },
  {
    question: 'What kind of patient support is available?',
    answer: 'We offer wellness calls, transportation coordination, and resources for caregivers.'
  },
  {
    question: 'How quickly will I hear back?',
    answer: 'Most requests are reviewed within 24 hours. Urgent needs are prioritized by the support team.'
  },
  {
    question: 'What are the clinic timings?',
    answer: 'Our clinic operates Monday to Friday, 9 AM to 5 PM. For after-hours support, please call our hotline.'
  },
  {
    question: 'Can I update my contact information after submitting?',
    answer: 'Yes, please email us at support@clinic.com with the updated information.'
  },
  {
    question: 'Is there a way to track my support request?',
    answer: 'You will receive a confirmation email with a reference number to track your request.'
  },
  {
    question: 'How can I book an appointment?',
    answer: 'Fill out the support form and our team will contact you.'
  },
  {
    question: 'What if I need urgent help?',
    answer: 'For urgent assistance, please call our 24/7 hotline at (555) 123-4567.'    
  },
  {
    question:'Is my information secure?',
    answer: 'Yes, we take your privacy seriously. All information submitted through the form is encrypted and only accessible to our support team.'
  }
];

function generateSmartSummary(values) {
  const roleLabel = values.role === 'patient-support' ? 'Patient Support' : values.role === 'volunteer' ? 'Volunteer' : 'General Contact';
  return `Summary for ${values.name} (${values.email}):\n- Age: ${values.age || 'Not provided'}\n- Role: ${roleLabel}\n- Message: ${values.message}`;
}

function generateAutoResponseIdea(values) {
  const messagePreview = values.message.length > 80
    ? `${values.message.slice(0, 77)}...`
    : values.message;

  if (values.role === 'patient-support') {
    return `Auto-response idea for patient support:\nThank you for your request. Your message about \"${messagePreview}\" has been forwarded to our care coordination team. We will review your support needs and follow up within 24 hours with tailored assistance.`;
  }

  if (values.role === 'volunteer') {
    return `Auto-response idea for volunteer interest:\nThanks for your interest in volunteering. We received your request and will send you onboarding details, next steps, and scheduling options shortly.`;
  }

  return `Auto-response idea for general contact:\nThank you for reaching out. Your message about \"${messagePreview}\" has been received. A team member will reply with the right contact or next steps within one business day.`;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const values = {
    name: document.getElementById('name').value.trim(),
    age: document.getElementById('age').value.trim(),
    email: document.getElementById('email').value.trim(),
    role: document.getElementById('role').value,
    message: document.getElementById('message').value.trim()
  };

  summary.textContent = generateSmartSummary(values);
  autoResponse.textContent = generateAutoResponseIdea(values);
  summary.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  form.reset();
});

faqBtn.addEventListener('click', () => {
  const suggestion = faqSuggestions[Math.floor(Math.random() * faqSuggestions.length)];
  faqOutput.textContent = `Q: ${suggestion.question}\nA: ${suggestion.answer}`;
});
