const languageData = {
  html: {
    title: 'HTML',
    points: [
      'Defines the structure of a web page.',
      'Uses semantic tags such as <header>, <section>, <article>, and <footer>.',
      'Supports forms, tables, links, images, and multimedia.'
    ],
    code: `<h1>Welcome to CyberNinjas</h1>
<p>Learn Full Stack Development</p>
<a href="#start">Start Now</a>`
  },
  css: {
    title: 'CSS',
    points: [
      'Controls layout, colors, spacing, and fonts.',
      'Allows responsive design with media queries.',
      'Adds hover effects, animations, and transitions.'
    ],
    code: `body {
  font-family: 'Poppins', sans-serif;
  background: #0f172a;
  color: #e2e8f0;
}

.card {
  padding: 1rem;
  border-radius: 12px;
}`
  },
  js: {
    title: 'JavaScript',
    points: [
      'Makes web pages interactive and dynamic.',
      'Handles events, validation, and API requests.',
      'Updates the DOM without reloading the page.'
    ],
    code: `const button = document.querySelector('#btn');
button.addEventListener('click', () => {
  document.body.style.background = '#111827';
});`
  },
  bs: {
    title: 'Bootstrap',
    points: [
      'Provides ready-made responsive components.',
      'Speeds up UI creation with grids and cards.',
      'Includes navbars, buttons, modals, and carousels.'
    ],
    code: `<div class="row g-4">
  <div class="col-md-6">
    <div class="card p-3">Card Example</div>
  </div>
</div>`
  }
};

const langButtons = document.querySelectorAll('.lang-btn');
const langPanels = document.querySelectorAll('.lang-panel');
const codeExample = document.getElementById('code-example');

langButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const target = button.dataset.target;

    langButtons.forEach((btn) => btn.classList.remove('active'));
    langPanels.forEach((panel) => panel.classList.remove('active'));

    button.classList.add('active');
    document.getElementById(target)?.classList.add('active');

    const current = languageData[target];
    if (current) {
      document.querySelector(`#${target} h3`).textContent = current.title;
      const ul = document.querySelector(`#${target} ul`);
      ul.innerHTML = '';
      current.points.forEach((point) => {
        const li = document.createElement('li');
        li.innerHTML = point;
        ul.appendChild(li);
      });
      codeExample.textContent = current.code;
    }
  });
});

const labButtons = document.querySelectorAll('.lab-btn');
const labEditors = document.querySelectorAll('.lab-editor');
const labPreview = document.getElementById('lab-preview');
const runLab = document.getElementById('runLab');

if (labPreview) {
  labPreview.setAttribute('sandbox', 'allow-scripts allow-modals');
}

function runLiveLab() {
  if (!labPreview) return;

  const html = document.getElementById('lab-html')?.value || '';
  const css = document.getElementById('lab-css')?.value || '';
  const js = document.getElementById('lab-js')?.value || '';

  labPreview.srcdoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>${css}</style>
      </head>
      <body>
        ${html}
        <script>${js}<\/script>
      </body>
    </html>
  `;
}

labButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const target = button.dataset.lab;

    labButtons.forEach((btn) => btn.classList.remove('active'));
    labEditors.forEach((editor) => editor.classList.remove('active'));

    button.classList.add('active');
    document.getElementById(`lab-${target}`)?.classList.add('active');
  });
});

if (runLab) {
  runLab.addEventListener('click', runLiveLab);
}

runLiveLab();

const navbar = document.querySelector('.header');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

document.getElementById('year').textContent = new Date().getFullYear();
