// typing effect for home page
function typeWriter(elementId, text, speed) {
  let i = 0;
  const el = document.getElementById(elementId);
  if(!el) return;
  el.innerHTML = '';
  function typing() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

// smooth scroll for local links
document.addEventListener('click', function(e){
  if(e.target.tagName === 'A' && e.target.getAttribute('href') && e.target.getAttribute('href').startsWith('#')){
    e.preventDefault();
    const target = document.querySelector(e.target.getAttribute('href'));
    if(target) target.scrollIntoView({behavior:'smooth'});
  }
});

window.addEventListener('load', function(){
  // start typing
  typeWriter('typing-text', "Hi, I'm MOHAMED MONTSER RAMADAN 👨‍💻 ", 50);
});