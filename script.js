(function(){
  var btn=document.getElementById('open'),env=document.getElementById('envelope'),letter=document.getElementById('letter');
  var song=document.getElementById('song'),mute=document.getElementById('mute'),broken=false;
  song.volume=0.7;
  song.addEventListener('error',function(){broken=true;mute.classList.remove('show');});
  function sync(){mute.textContent=song.paused?'♪':'❚❚';}
  song.addEventListener('play',sync);song.addEventListener('pause',sync);
  mute.addEventListener('click',function(){if(song.paused){song.play().catch(function(){});}else{song.pause();}});
  btn.addEventListener('click',function(){
    var p=song.play();
    if(p&&p.catch){p.catch(function(){});}
    env.classList.add('gone');
    setTimeout(function(){
      env.style.display='none';
      letter.classList.add('show');
      if(!broken){mute.classList.add('show');}
      window.scrollTo(0,0);
    },550);
  });
})();
