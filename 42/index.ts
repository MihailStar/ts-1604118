const [$firstForm, $secondForm] = Array.from(document.querySelectorAll('form'));
const $forms = [$firstForm, $secondForm];

$forms.forEach(($form) => {
  if ($form === undefined) {
    throw new Error(`Form not found`);
  }
});

const $email = $firstForm.querySelector('#email') as HTMLInputElement;
const $title = $secondForm.querySelector('#title') as HTMLInputElement;
const $text = $secondForm.querySelector('#text') as HTMLTextAreaElement;
const $checkbox = $secondForm.querySelector('#checkbox') as HTMLInputElement;
const $fields = [$email, $title, $text, $checkbox];

$fields.forEach(($field) => {
  if ($field === null) {
    throw new Error(`Field not found`);
  }
});

const formData = {
  email: '',
  title: '',
  text: '',
  checkbox: false,
};

function validateFormData(data: typeof formData): boolean {
  if (Object.values(data).every((value) => Boolean(value))) {
    return true;
  }

  console.log('Please, complete all fields');
  return false;
}

function checkFormData(data: typeof formData): void {
  const emails = ['example@gmail.com', 'example@ex.com', 'admin@gmail.com'];

  if (emails.some((email) => email === data.email)) {
    console.log('This email is already exist');
    return;
  }

  console.log('Posting data...');
}

$forms.forEach(($form) => {
  $form.addEventListener('submit', (event) => {
    event.preventDefault();

    formData.email = $email.value;
    formData.title = $title.value;
    formData.text = $text.value;
    formData.checkbox = $checkbox.checked;

    if (validateFormData(formData)) {
      checkFormData(formData);
    }
  });
});
