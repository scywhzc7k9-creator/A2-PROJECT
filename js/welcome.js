// Welcome guide and progress for the three demo activities.
const welcomeGuide=document.querySelector('#welcome-guide');
const guideOpen=document.querySelector('#guide-open');
const progressLabel=document.querySelector('#challenge-progress');
const completedChallenges=new Set();
const guideSessionKey='modular-classroom-comic-welcome-v2';

function openWelcome() {
  if (welcomeGuide.open || typeof welcomeGuide.showModal!=='function') return;
  welcomeGuide.showModal();
  try { sessionStorage.setItem(guideSessionKey,'1'); } catch {}
}

function markChallenge(name) {
  if (completedChallenges.has(name)) return;
  completedChallenges.add(name);
  progressLabel.textContent=completedChallenges.size===3
    ? 'All three challenges complete. What would you change in your own design?'
    : completedChallenges.size+' of 3 challenges complete';
  const card=welcomeGuide.querySelector('[data-guide-target="'+name+'"]');
  if (card) card.classList.add('is-complete','mission-button');
}

function openChallenge(target) {
  welcomeGuide.close();
  if (location.hash!=='#'+target) location.hash=target;
  // Wait for the tab to reveal its content before scrolling and moving focus.
  requestAnimationFrame(()=>{
    const section=document.getElementById(target);
    const heading=section?.querySelector('h1,h2');
    if (heading) {
      heading.setAttribute('tabindex','-1');
      heading.focus({preventScroll:true});
    }
    section?.scrollIntoView({block:'start'});
  });
}

guideOpen.addEventListener('click',openWelcome);
document.querySelector('#welcome-close').addEventListener('click',()=>welcomeGuide.close());
document.querySelector('#welcome-start').addEventListener('click',()=>openChallenge('demo'));
welcomeGuide.querySelectorAll('[data-guide-target]').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();
  openChallenge(link.dataset.guideTarget);
}));
welcomeGuide.addEventListener('close',()=>{
  if (document.activeElement===document.body) guideOpen.focus();
});
let seenWelcome=false;
try { seenWelcome=sessionStorage.getItem(guideSessionKey)==='1'; } catch {}
if (!seenWelcome) openWelcome();

document.addEventListener('classroom-challenge',event=>markChallenge(event.detail));
