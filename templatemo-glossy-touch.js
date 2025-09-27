let currentPage = 'home';

        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update navigation
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('onclick') === `showPage('${pageId}')`) {
                    link.classList.add('active');
                }
            });
            
            currentPage = pageId;
            
            // Move footer to the active page
            const footer = document.getElementById('footer');
            const activePage = document.getElementById(pageId);
            activePage.appendChild(footer);
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Initialize footer position
        window.addEventListener('DOMContentLoaded', () => {
            const footer = document.getElementById('footer');
            const homePage = document.getElementById('home');
            homePage.appendChild(footer);
        });

        // Add interactive parallax effect to background shapes
        document.addEventListener('mousemove', (e) => {
            const shapes = document.querySelectorAll('.shape');
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 0.5;
                const xPos = (x - 0.5) * speed * 20;
                const yPos = (y - 0.5) * speed * 20;
                shape.style.transform = `translate(${xPos}px, ${yPos}px)`;
            });
        });

        // Add scroll-based animations
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = document.querySelector('.bg-shapes');
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        });

        // Add click ripple effect to glass elements
        document.querySelectorAll('.glass').forEach(element => {
            element.addEventListener('click', function(e) {
                const ripple = document.createElement('div');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    background: rgba(255, 255, 255, 0.3);
                    border-radius: 50%;
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                    z-index: 1000;
                `;
                
                this.style.position = 'relative';
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });

        // Add ripple animation keyframes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Form submission handling
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Create success message
            const successMsg = document.createElement('div');
            successMsg.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(46, 204, 113, 0.9);
                color: white;
                padding: 20px 40px;
                border-radius: 10px;
                backdrop-filter: blur(20px);
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            `;
            successMsg.textContent = 'Message sent successfully! We\'ll get back to you soon.';
            
            document.body.appendChild(successMsg);
            
            // Remove message after 3 seconds
            setTimeout(() => {
                successMsg.remove();
            }, 3000);
            
            // Reset form
            this.reset();
        });

        // Add fade in animation
        const fadeStyle = document.createElement('style');
        fadeStyle.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            }
        `;
        document.head.appendChild(fadeStyle);

        // Simple storage key
    const STORAGE_KEY = 'portfolio_works_v1';

    // Utilities: read file as data URL
    function fileToDataURL(file){
      return new Promise((res, rej)=>{
        const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=rej; r.readAsDataURL(file);
      });
    }

    // Load and save
    function loadWorks(){
      try{ const raw = localStorage.getItem(STORAGE_KEY); return raw?JSON.parse(raw):[] }catch(e){console.error(e); return []}
    }
    function saveWorks(list){ localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); }

    // Render
    const worksEl=document.getElementById('works'); const countEl=document.getElementById('count'); const emptyNote=document.getElementById('emptyNote');
    function renderWorks(){
      const list = loadWorks(); worksEl.innerHTML=''; countEl.textContent = list.length + (list.length===1? ' project' : ' projects');
      if(list.length===0){ emptyNote.style.display='block'; return } else emptyNote.style.display='none';
      for(const w of list){
        const card=document.createElement('div'); card.className='work-card';
        const thumb=document.createElement('div'); thumb.className='thumb';
        if(w.images && w.images.length>0){ const img=document.createElement('img'); img.src=w.images[0]; thumb.appendChild(img) } else { thumb.textContent='No preview' }
        card.appendChild(thumb);
        const title=document.createElement('div'); title.innerHTML = `<strong>${escapeHtml(w.title)}</strong><div class="muted">${escapeHtml(w.description||'')}</div>`;
        card.appendChild(title);
        const meta=document.createElement('div'); meta.className='meta';
        const left=document.createElement('div'); left.className='muted'; left.textContent = (w.zip? 'Has ZIP':'No ZIP');
        const actions=document.createElement('div'); actions.className='actions';

        const viewBtn=document.createElement('button'); viewBtn.className='btn secondary'; viewBtn.textContent='View'; viewBtn.onclick=()=>openViewer(w);
        const editBtn=document.createElement('button'); editBtn.className='btn'; editBtn.textContent='Edit'; editBtn.onclick=()=>populateForm(w.id);
        const dlBtn=document.createElement('button'); dlBtn.className='btn secondary'; dlBtn.textContent='Download ZIP'; dlBtn.onclick=()=>downloadZip(w);
        const delBtn=document.createElement('button'); delBtn.className='btn secondary'; delBtn.textContent='Delete'; delBtn.onclick=()=>deleteWork(w.id);

        actions.appendChild(viewBtn); actions.appendChild(editBtn); actions.appendChild(dlBtn); actions.appendChild(delBtn);
        meta.appendChild(left); meta.appendChild(actions);
        card.appendChild(meta);
        worksEl.appendChild(card);
      }
    }

    function escapeHtml(s){ if(!s) return ''; return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') }

    // Form handling
    const form = document.getElementById('workForm'); const titleEl=document.getElementById('title'); const descEl=document.getElementById('description'); const imagesEl=document.getElementById('images'); const imagesPreview=document.getElementById('imagesPreview'); const zipEl=document.getElementById('zipfile'); const workIdEl=document.getElementById('workId');

    let currentImageData = []; // dataURL list when building project
    let currentZipData = null; // {name, dataURL}

    imagesEl.addEventListener('change', async (ev)=>{
      const files = Array.from(ev.target.files || []);
      if(files.length > 5){ alert('Please select up to 5 images.'); imagesEl.value=''; return }
      imagesPreview.innerHTML=''; currentImageData=[];
      for(const f of files){ const data = await fileToDataURL(f); currentImageData.push(data); const img=document.createElement('img'); img.className='img-preview'; img.src=data; imagesPreview.appendChild(img); }
    });

    zipEl.addEventListener('change', async (ev)=>{
      const f = ev.target.files[0]; if(!f) { currentZipData=null; return }
      const data = await fileToDataURL(f); currentZipData = {name:f.name, data};
    });

    form.addEventListener('submit', async (ev)=>{
      ev.preventDefault(); const id = workIdEl.value || Date.now().toString();
      // if user didn't pick new images, keep existing ones when editing
      let images = currentImageData.slice();
      // if none chosen and editing, keep old
      const existing = loadWorks().find(x=>x.id===id);
      if(images.length===0 && existing) images = existing.images || [];
      let zip = currentZipData || (existing? existing.zip : null);

      const work = {id, title: titleEl.value.trim(), description: descEl.value.trim(), images, zip, created: existing? existing.created : new Date().toISOString() };
      // save
      const list = loadWorks().filter(x=>x.id!==id); list.unshift(work); saveWorks(list);
      resetForm(); renderWorks();
    });

    document.getElementById('newWorkBtn').addEventListener('click', ()=>{ resetForm(); window.scrollTo({top:0,behavior:'smooth'}) });
    document.getElementById('cancelBtn').addEventListener('click', resetForm);

    function resetForm(){ workIdEl.value=''; titleEl.value=''; descEl.value=''; imagesEl.value=''; imagesPreview.innerHTML=''; zipEl.value=''; currentImageData=[]; currentZipData=null; document.getElementById('saveBtn').textContent='Save Project'; }

    function populateForm(id){ const list=loadWorks(); const w = list.find(x=>x.id===id); if(!w) return; workIdEl.value=w.id; titleEl.value=w.title; descEl.value=w.description||''; imagesPreview.innerHTML=''; currentImageData = w.images ? w.images.slice() : []; for(const data of currentImageData){ const img=document.createElement('img'); img.className='img-preview'; img.src=data; imagesPreview.appendChild(img); } currentZipData = w.zip || null; document.getElementById('saveBtn').textContent='Update Project'; window.scrollTo({top:0,behavior:'smooth'});
    }

    function deleteWork(id){ if(!confirm('Delete this project?')) return; const list = loadWorks().filter(x=>x.id!==id); saveWorks(list); renderWorks(); }

    // download zip. If none, alert. If zip is base64 dataURL, convert
    function downloadZip(work){ if(!work.zip){ alert('No ZIP attached to this project.'); return }
      try{
        const dataURL = work.zip.data || work.zip.dataUrl || work.zip.dataURL || work.zip.data;
        // If object contains dataUri as 'data:...'
        const d = work.zip.data || work.zip.dataUrl || work.zip.dataURL || (work.zip.data ? work.zip.data : work.zip);
        const dataUri = (typeof d === 'string') ? d : work.zip.data;
        if(!dataUri || !dataUri.startsWith('data:')){ alert('ZIP data corrupt'); return }
        const arr = dataUri.split(','); const mime = arr[0].match(/:(.*?);/)[1]; const bstr = atob(arr[1]); let n=bstr.length; const u8=new Uint8Array(n); while(n--) u8[n]=bstr.charCodeAt(n);
        const blob = new Blob([u8], {type:mime}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download = work.zip.name || 'project.zip'; document.body.appendChild(a); a.click(); a.remove();
      }catch(e){ console.error(e); alert('Could not download zip (data may be large or corrupted).') }
    }

    // Viewer modal
    const modal=document.getElementById('modal'); const viewerImg=document.getElementById('viewerImg'); const viewerTitle=document.getElementById('viewerTitle'); let viewerImages=[]; let viewerIndex=0;
    function openViewer(work){ viewerImages = work.images || []; if(viewerImages.length===0){ alert('No images to view'); return }
      viewerIndex=0; viewerImg.src = viewerImages[viewerIndex]; viewerTitle.textContent = work.title || 'Images'; modal.classList.add('open'); modal.setAttribute('aria-hidden','false');
    }
    function closeViewer(){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); viewerImg.src=''; }
    document.getElementById('closeModal').addEventListener('click', closeViewer);
    document.getElementById('prevImg').addEventListener('click', ()=>{ if(!viewerImages.length) return; viewerIndex = (viewerIndex-1+viewerImages.length)%viewerImages.length; viewerImg.src=viewerImages[viewerIndex]; });
    document.getElementById('nextImg').addEventListener('click', ()=>{ if(!viewerImages.length) return; viewerIndex = (viewerIndex+1)%viewerImages.length; viewerImg.src=viewerImages[viewerIndex]; });
    modal.addEventListener('click', (e)=>{ if(e.target===modal) closeViewer(); });

    // export / import JSON
    document.getElementById('exportBtn').addEventListener('click', ()=>{
      const data = localStorage.getItem(STORAGE_KEY) || '[]'; const blob = new Blob([data], {type:'application/json'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='portfolio-export.json'; document.body.appendChild(a); a.click(); a.remove();
    });
    document.getElementById('importBtn').addEventListener('click', ()=>{ document.getElementById('importFile').click(); });
    document.getElementById('importFile').addEventListener('change', async (ev)=>{
      const f = ev.target.files[0]; if(!f) return; const text = await f.text(); try{ const parsed=JSON.parse(text); if(!Array.isArray(parsed)) throw new Error('Invalid file'); saveWorks(parsed); renderWorks(); alert('Imported projects (existing data replaced).'); }catch(e){ alert('Invalid JSON file.'); }
    });

    // Clear all
    document.getElementById('clearAllBtn').addEventListener('click', ()=>{ if(confirm('Clear ALL saved projects? This cannot be undone.')){ localStorage.removeItem(STORAGE_KEY); renderWorks(); } });

    // Init
    renderWorks();