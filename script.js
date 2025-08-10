// small site JS: menu toggle, reveal on scroll, interactive modal, checklist download/print

document.addEventListener('DOMContentLoaded', () => {
  // nav toggle for small screens
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle) {
    toggle.addEventListener('click', () => {
      if (navLinks.style.display === 'flex') navLinks.style.display = '';
      else navLinks.style.display = 'flex';
    });
  }

  // reveal on scroll using IntersectionObserver
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(ent => {
      if (ent.isIntersecting) {
        ent.target.classList.add('revealed');
        io.unobserve(ent.target);
      }
    });
  }, {threshold: 0.12});
  reveals.forEach(r => io.observe(r));

  // modal / interactive cards
  const modal = document.getElementById('infoModal');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');

  const messages = {
    phishing: {
      title: 'Phishing (Email)',
      body: `<p><strong>Red flags:</strong></p>
             <ul>
               <li>Lookalike domain (e.g., <code>yourbank-update.com</code>).</li>
               <li>Urgent action/pressure language.</li>
               <li>Generic greeting & poor grammar.</li>
             </ul>
             <p><strong>Tip:</strong> Never click links — open the official site manually.</p>`
    },
    phish_link: {
      title: 'Suspicious Link',
      body: `<p>Links may hide a different destination. Hover to preview, and if unsure go to the official site directly.</p>`
    },
    smishing: {
      title: 'Smishing (SMS)',
      body: `<p>SMS messages often include short links and urgent requests. Do not share OTPs.</p>`
    },
    vishing: {
      title: 'Vishing (Phone)',
      body: `<p>Caller ID can be spoofed. Verify identity using independent channels before giving information.</p>`
    },
    baiting: {
      title: 'Baiting',
      body: `<p>Physical media (USB) left around may contain malware. Do not plug unknown drives into your device.</p>`
    },
    pretexting: {
      title: 'Pretexting',
      body: `<p>Verify the caller/requestor using trusted internal channels. Do not accept unexpected requests for credentials.</p>`
    },
    tailgating: {
      title: 'Tailgating',
      body: `<p>Ask politely for ID or report security breaches instead of letting someone follow you in.</p>`
    }
  };

  function openModal(key) {
    const msg = messages[key];
    if (!msg) return;
    modalContent.innerHTML = `<h3>${msg.title}</h3>${msg.body}`;
    modal.style.display = 'flex';
    modal.setAttribute('aria-hidden', 'false');
  }

  modalClose && modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
  });

  // close when clicking outside
  modal && modal.addEventListener('click', (ev) => {
    if (ev.target === modal) {
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
    }
  });

  // wire interactive cards
  document.querySelectorAll('.interactive').forEach(el => {
    el.addEventListener('click', () => {
      const key = el.dataset.key;
      // some items use special keys
      if (key) openModal(key);
    });
  });

  // highlight "phish-link" clickable inside threats page (if present)
  document.querySelectorAll('.interactive[data-key="phishing"]').forEach(x=>{
    // nothing extra - main interactive above handles it
  });
  const phishLink = document.querySelector('.highlight.interactive[data-key="phish-link"]');
  if (phishLink) phishLink.addEventListener('click', ()=> openModal('phishing'));

  // download checklist (prevention page)
  const downloadBtn = document.getElementById('downloadChecklist');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const text = `Prevention Checklist - Hack Me If You Can

1. Verify the sender's full email address.
2. Hover over links to see the real URL.
3. Enable Multi-Factor Authentication (MFA).
4. Use unique passwords and a password manager.
5. Report suspicious messages to IT or the platform.
`;
      const blob = new Blob([text], {type: 'text/plain'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'social_engineering_checklist.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  // print checklist
  const printBtn = document.getElementById('printChecklist');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
});
