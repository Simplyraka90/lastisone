// AOS init
AOS.init({ once: true });

// Theme toggle
function toggleTheme(){
  document.body.classList.toggle('dark');
  localStorage.theme = document.body.classList.contains('dark')? 'dark':'';
}
if(localStorage.theme==='dark') document.body.classList.add('dark');

// Typewriter effect
const roles = ["Rachit Rathore","Front‑End Developer","Logo Designer","Intraday Trader"];
let i=0,j=0, current='', deleting=false;
(function type(){
  const el = document.querySelector('.typed-text');
  if(!el) return;
  if(!deleting) {
    current = roles[i].slice(0, ++j);
  } else {
    current = roles[i].slice(0, --j);
  }
  el.textContent = current;
  if(j===roles[i].length){ deleting = true; setTimeout(type,1000); }
  else if(j===0 && deleting){ deleting=false; i=(i+1)%roles.length; setTimeout(type,200); }
  else setTimeout(type, deleting?50:100);
})();

// Portfolio modal
function openModal(title,img,link){
  const html = `<h2>${title}</h2><img src="${img}" alt=""><p><a href="${link}" target="_blank">View Project</a></p>`;
  document.getElementById('modal-body').innerHTML = html;
  document.getElementById('portfolio-modal').style.display = 'flex';
}
function closeModal(){
  document.getElementById('portfolio-modal').style.display = 'none';
}

// Contact form submit
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = this.name.value.trim(), phone = this.phone.value.trim(), msg=this.message.value.trim();
  if(phone.length<10){ alert('Enter valid phone'); return; }
  const url = `https://wa.me/91${phone}?text=Hi%20Rachit,%20I'm%20${encodeURIComponent(name)}.%20${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
});
//form
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([data.name, data.email, data.subject, data.message, new Date()]);
  return ContentService.createTextOutput(
    JSON.stringify({ result: "success" })
  ).setMimeType(ContentService.MimeType.JSON);
}

//email fun

  const form = document.getElementById('contact-form');
  const thankYou = document.getElementById('thankyou-msg');

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // prevent default redirect

    const formData = new FormData(form);
    
    fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    }).then(response => {
      if (response.ok) {
        form.reset();
        thankYou.classList.remove('hidden');
      } else {
        alert('Something went wrong. Please try again!');
      }
    });
  });
function switchTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.projects-container').forEach(div => div.classList.remove('active'));
    document.getElementById(tab).classList.add('active');
    event.target.classList.add('active');
  }

  function openModal(title, desc, img) {
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-desc').innerText = desc;
    document.getElementById('modal-img').src = img;
    document.getElementById('portfolio-modal').classList.add('show');
  }

  function closeModal() {
    document.getElementById('portfolio-modal').classList.remove('show');
  }
const track = document.querySelector('.testimonial-track');
  const dots = document.querySelectorAll('.dot');
  let index = 0;
  let interval;

  function showSlide(i) {
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[i].classList.add('active');
  }

  function nextSlide() {
    index = (index + 1) % dots.length;
    showSlide(index);
  }

  function startSlider() {
    interval = setInterval(nextSlide, 5000);
  }

  function stopSlider() {
    clearInterval(interval);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      index = i;
      showSlide(index);
    });
  });

  document.querySelector('.testimonial-slider').addEventListener('mouseenter', stopSlider);
  document.querySelector('.testimonial-slider').addEventListener('mouseleave', startSlider);

  startSlider();
