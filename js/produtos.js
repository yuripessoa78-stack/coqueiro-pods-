/* ═══════════════════════════════════════════════════════
   MAIS PRODUTOS — lista editável
   ───────────────────────────────────────────────────────
   Cada linha = um produto. Campos:
     brand : marca (texto pequeno verde)
     name  : nome do produto
     desc  : descrição curta
     price : preço de venda (número, ex.: 90 ou 89.9)
     img   : caminho da foto, ex.: 'img/mais/elfbar-bc15k.jpg'
             (deixe '' para mostrar "Foto em breve")

   PARA ADICIONAR: copie uma linha e cole no fim da lista.
   PARA REMOVER:   apague a linha.
═══════════════════════════════════════════════════════ */
var WHATSAPP = '5511965085242';

var MAIS_PRODUTOS = [
  { brand:'Elf Bar',     name:'EB Create BC Pro 40K', desc:'40.000 puffs · sem garantia', price:83,  img:'' },
  { brand:'Elf Bar',     name:'BC 15K',               desc:'15.000 puffs',                price:90,  img:'' },
  { brand:'Elf Bar',     name:'GH 23K',               desc:'23.000 puffs',                price:109, img:'' },
  { brand:'Elf Bar',     name:'EW 25K',               desc:'25.000 puffs',                price:115, img:'' },
  { brand:'Elf Bar',     name:'Refil EW 25K',         desc:'25.000 puffs · refil',        price:100, img:'' },
  { brand:'Elf Bar',     name:'TE 30K',               desc:'30.000 puffs',                price:108, img:'' },
  { brand:'Elf Bar',     name:'Duke 35K',             desc:'35.000 puffs',                price:110, img:'' },
  { brand:'Elf Bar',     name:'45K',                  desc:'45.000 puffs',                price:125, img:'' },
  { brand:'Lost Mary',   name:'30K',                  desc:'30.000 puffs',                price:93,  img:'' },
  { brand:'Ignite',      name:'V Nano',               desc:'',                            price:68,  img:'' },
  { brand:'Ignite',      name:'V600',                 desc:'',                            price:63,  img:'' },
  { brand:'Ignite',      name:'V35',                  desc:'',                            price:70,  img:'' },
  { brand:'Ignite',      name:'V55',                  desc:'',                            price:92,  img:'' },
  { brand:'Ignite',      name:'V80 Slim',             desc:'',                            price:99,  img:'' },
  { brand:'Ignite',      name:'V155',                 desc:'',                            price:103, img:'' },
  { brand:'Ignite',      name:'V300',                 desc:'',                            price:120, img:'' },
  { brand:'Ignite',      name:'V400 Ice',             desc:'',                            price:120, img:'' },
  { brand:'Ignite',      name:'V400 Sweet',           desc:'',                            price:117, img:'' },
  { brand:'Ignite',      name:'V400 Mix',             desc:'',                            price:122, img:'' },
  { brand:'Ignite',      name:'V500',                 desc:'',                            price:131, img:'' },
  { brand:'Waka',        name:'50K',                  desc:'50.000 puffs',                price:110, img:'' },
  { brand:'Oxbar',       name:'30K',                  desc:'30.000 puffs',                price:103, img:'' },
  { brand:'The Black Sheep', name:'25K',              desc:'25.000 puffs',                price:93,  img:'' },
  { brand:'Masking',     name:'50K',                  desc:'50.000 puffs',                price:100, img:'' },
  { brand:'Nikbar',      name:'30K',                  desc:'30.000 puffs',                price:95,  img:'' },
  { brand:'Extra Bar',   name:'30K',                  desc:'30.000 puffs',                price:97,  img:'' },
  { brand:'Dinner Lady', name:'20K',                  desc:'20.000 puffs',                price:102, img:'' },
  { brand:'Geek Bar',    name:'25K',                  desc:'25.000 puffs',                price:95,  img:'' },
  { brand:'Rabbeats',    name:'50K',                  desc:'50.000 puffs',                price:103, img:'' }
];

/* ── Código que desenha os cards (não precisa mexer) ── */
(function(){
  var grid = document.getElementById('mgrid');
  if (!grid) return;
  var WA_ICON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.136.564 4.14 1.546 5.877L.057 23.5l5.773-1.516A11.953 11.953 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.655-.49-5.19-1.348l-.371-.221-3.428.9.916-3.338-.242-.386A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function money(n){return 'R$&nbsp;'+Number(n).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});}
  grid.innerHTML = MAIS_PRODUTOS.map(function(p){
    var full = p.brand+' '+p.name;
    var media = p.img
      ? '<img class="pimg" loading="lazy" src="'+esc(p.img)+'" alt="'+esc(full)+'">'
      : '<div class="pimg-ph"><span class="ph-icon">📸</span><span class="ph-txt">Foto em breve</span></div>';
    var msg = 'Olá! Tenho interesse no '+full+(p.desc?' ('+p.desc+')':'')+'. Poderia me dar mais informações?';
    return '<article class="pcard">'+media+
      '<div class="pinfo"><p class="pbrand">'+esc(p.brand)+'</p><h3 class="pname">'+esc(p.name)+'</h3>'+
      '<p class="pdesc">'+(esc(p.desc)||'&nbsp;')+'</p>'+
      '<div class="pfooter"><div class="pprice">'+money(p.price)+'</div>'+
      '<a class="pcta" href="https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener" aria-label="Pedir via WhatsApp">'+WA_ICON+'</a>'+
      '</div></div></article>';
  }).join('');
})();
