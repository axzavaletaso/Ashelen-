document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('open');
  var env = document.getElementById('envelope');
  var letter = document.getElementById('letter');
  var song = document.getElementById('song');
  var mute = document.getElementById('mute');
  var broken = false;

  function openLetter() {
    // La música nunca debe impedir que se abra la carta
    try {
      if (song) {
        song.volume = 0.7;
        var p = song.play();
        if (p && p.catch) { p.catch(function () {}); }
      }
    } catch (e) {}

    env.classList.add('gone');
    setTimeout(function () {
      env.style.display = 'none';
      letter.classList.add('show');
      if (mute && !broken) { mute.classList.add('show'); }
      window.scrollTo(0, 0);
    }, 550);
  }

  if (song) {
    song.addEventListener('error', function () {
      broken = true;
      if (mute) { mute.classList.remove('show'); }
    });
    song.addEventListener('play', function () { if (mute) { mute.textContent = '❚❚'; } });
    song.addEventListener('pause', function () { if (mute) { mute.textContent = '♪'; } });
  }

  if (mute && song) {
    mute.addEventListener('click', function () {
      if (song.paused) { song.play().catch(function () {}); } else { song.pause(); }
    });
  }

  if (btn) { btn.addEventListener('click', openLetter); }
});
