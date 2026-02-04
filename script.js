function toggleMenu(){
  const nav = document.getElementById("nav");
  nav.classList.toggle("show");
}

document.getElementById("year").textContent = new Date().getFullYear();

function sendMail(e){
  e.preventDefault();
  const form = document.getElementById("contactForm");
  const name = form.elements["name"].value.trim();
  const phone = form.elements["phone"].value.trim();
  const message = form.elements["message"].value.trim();

  const subject = encodeURIComponent("SRT Website Inquiry");
  const body = encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\n\nMessage:\n${message}\n\nSent from srt.om website`
  );

  // Change this email to your official email
  window.location.href = `mailto:info@srt.om?subject=${subject}&body=${body}`;
  return false;
}
