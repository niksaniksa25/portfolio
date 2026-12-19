(() => {
  const hero = $('#home'), globe = $('#earth'), sphere = $('#sphere');
  const ctx = globe.getContext('2d'), sky = $('#sky'), stars = sky.getContext('2d');
  const rad = Math.PI / 180, tau = 2*Math.PI;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let yaw = 36*rad, tilt = 25*rad, auto = !reduced, drag = null;
  let dirty = true, active = true, last = 0, texture, oldTilt, frame, n;
  let lookup, brightness, halo, dots = [], dx = 0, dy = 0;
  const markers = countries.map((country,i) => {
    const pin = document.createElement('button');
    pin.className = i ? 'pin' : 'pin home';
    pin.setAttribute('aria-label',country.name);
    pin.onclick = () => openDetails(country);
    pin.onfocus = () => setSpin(false);
    $('#pins').append(pin);
    return {pin, lat:country.lat*rad, lon:country.lon*rad};
  });

  function resize() {
    const size = Math.min(850,Math.round(sphere.clientWidth*Math.min(devicePixelRatio,1.6)));
    if(size !== n) {
      n = size;
      globe.width = globe.height = n;
      frame = ctx.createImageData(n,n);
      lookup = new Uint32Array(n*n);
      brightness = new Float32Array(n*n);
      halo = new Float32Array(n*n);
      oldTilt = null;
    }
    sky.width = hero.clientWidth;
    sky.height = hero.clientHeight;
    dots = Array.from({length:Math.min(950,sky.width*sky.height/1400)},()=>[
      Math.random()*sky.width,Math.random()*sky.height,Math.random()**4*1.5+.35,Math.random()*tau
    ]);
    dirty = true;
  }
  new ResizeObserver(resize).observe(sphere);
  new ResizeObserver(resize).observe(hero);
  resize();

  // Calculate latitude, longitude, sunlight and rim light only when the axis changes.
  function project() {
    const c = Math.cos(tilt), s = Math.sin(tilt);
    for(let j=0;j<n;j++) {
      const y = 1-(j+.5)*2/n;
      for(let i=0;i<n;i++) {
        const x = (i+.5)*2/n-1, k = j*n+i, depth = 1-x*x-y*y;
        if(depth<0) continue;
        const z = Math.sqrt(depth);
        const lat = Math.asin(Math.min(1,Math.max(-1,y*c+z*s)));
        const lon = Math.atan2(x,z*c-y*s);
        const v = Math.min(1023,Math.floor(512-lat*2048/tau));
        lookup[k] = v*4096 + (Math.floor(1024+lon*2048/tau)&2047);
        brightness[k] = .18 + 1.17*Math.max(0,.67*z-.57*x+.48*y);
        halo[k] = (1-z)**3;
        frame.data[k*4+3] = 255;
      }
    }
    oldTilt = tilt;
  }

  function draw() {
    if(oldTilt !== tilt) project();
    const shift = Math.round(yaw*2048/tau)&2047, pixels = frame.data;
    for(let i=0;i<lookup.length;i++) {
      const a = 4*i;
      if(!pixels[a+3]) continue;
      const b = 4*(lookup[i]+shift), light = brightness[i], edge = halo[i];
      pixels[a] = texture[b]*light + 68*edge;
      pixels[a+1] = texture[b+1]*light + 190*edge + 5;
      pixels[a+2] = texture[b+2]*light + 290*edge + 19;
    }
    ctx.putImageData(frame,0,0);
    const c = Math.cos(tilt), s = Math.sin(tilt);
    for(const {pin,lat,lon} of markers) {
      const x = Math.cos(lat)*Math.sin(lon-yaw);
      const z = Math.cos(lat)*Math.cos(lon-yaw);
      const y = c*Math.sin(lat)-s*z;
      pin.hidden = s*Math.sin(lat)+c*z < .075;
      pin.style.left = (50+50*x)+'%';
      pin.style.top = (50-50*y)+'%';
    }
    dirty = false;
  }

  const image = new Image();
  image.onload = () => {
    // Duplicate the texture horizontally so a turn across ±180° stays seamless.
    const tmp = document.createElement('canvas');
    tmp.width = 4096;
    tmp.height = 1024;
    const t = tmp.getContext('2d');
    t.drawImage(image,0,0,2048,1024);
    t.drawImage(image,2048,0,2048,1024);
    texture = t.getImageData(0,0,4096,1024).data;
    dirty = true;
  };
  image.src = 'earth.jpg';
  function setSpin(on) {
    auto = on;
    $('#spin').textContent = auto ? 'Ⅱ' : '▷';
    $('#spin').title = auto ? 'ბრუნვის შეჩერება' : 'ბრუნვის დაწყება';
    $('#spin').setAttribute('aria-label',$('#spin').title);
  }
  setSpin(auto);
  $('#spin').onclick = () => setSpin(!auto);
  function expand() {
    const big = hero.classList.toggle('large');
    $('#expand').textContent = big ? '×' : '⛶';
    $('#expand').setAttribute('aria-label',big?'დაბრუნება':'გლობუსის გადიდება');
    resize();
  }
  $('#expand').onclick = expand;
  document.addEventListener('keydown', e => {
    if(e.key==='Escape' && hero.classList.contains('large') && !$('#details').open) expand();
  });
  $('#details').addEventListener('click',e=>{
    if(e.target.id==='locate' && hero.classList.contains('large')) expand();
  },true);
  function rotate(horizontal,vertical) {
    yaw = (yaw+horizontal)%tau;
    tilt = Math.max(-Math.PI/2,Math.min(Math.PI/2,tilt+vertical));
    dirty = true;
  }
  globe.onpointerdown = e => {
    globe.setPointerCapture(e.pointerId);
    drag = [e.clientX,e.clientY];
    setSpin(false);
  };
  globe.onpointermove = e => {
    if(!drag) return;
    rotate((drag[0]-e.clientX)*3.4/sphere.clientWidth,(e.clientY-drag[1])*3.4/sphere.clientWidth);
    drag = [e.clientX,e.clientY];
  };
  globe.onlostpointercapture = () => drag=null;
  globe.onkeydown = e => {
    const step = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];
    if(!step) return;
    e.preventDefault();
    setSpin(false);
    rotate(step[0]*.15,step[1]*.15);
  };
  hero.addEventListener('pointermove',e=>{
    if(reduced) return;
    dx = (e.clientX/innerWidth-.5)*14;
    dy = (e.clientY/innerHeight-.5)*14;
  });
  function night(time) {
    stars.clearRect(0,0,sky.width,sky.height);
    for(const [x,y,r,p] of dots) {
      stars.globalAlpha = .56+.34*Math.sin(time*.001+p);
      stars.fillStyle = p>3?'#c7ecff':'#f6f7ff';
      const X = x+dx*r, Y = y+dy*r;
      stars.beginPath();
      stars.arc(X,Y,r,0,tau);
      stars.fill();
      if(r>1.72) {
        stars.fillRect(X-5,Y-.35,10,.7);
        stars.fillRect(X-.35,Y-5,.7,10);
      }
    }
    const u = (time%8500)/1450;
    if(!reduced && u<1) {
      const x = sky.width*(.58-.43*u), y = sky.height*(.04+.45*u);
      const streak = stars.createLinearGradient(x,y,x+135,y-75);
      streak.addColorStop(0,'#c4faff');
      streak.addColorStop(1,'#8dfaff00');
      stars.globalAlpha = Math.sin(Math.PI*u);
      stars.strokeStyle = streak;
      stars.beginPath();stars.moveTo(x,y);stars.lineTo(x+135,y-75);stars.stroke();
    }
  }
  new IntersectionObserver(([entry])=>{active=entry.isIntersecting}).observe(hero);
  function animate(now) {
    requestAnimationFrame(animate);
    if(!active || now-last<32 || $('#details').open) return;
    if(auto && !$('#pins').matches(':hover')) rotate(Math.min(now-last,60)*.000045,0);
    last = now;
    if(!reduced || dirty) night(reduced?0:now);
    if(dirty && texture) draw();
  }
  requestAnimationFrame(animate);
})();
