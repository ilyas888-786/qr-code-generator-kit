const $=id=>document.getElementById(id);
function fields(){const t=$('type').value;
 $('fields').innerHTML=t==='url'?'<label>URL or text</label><input id="v1" value="https://zkshajj.com">'
 :t==='wifi'?'<label>Network name (SSID)</label><input id="v1"><label>Password</label><input id="v2"><label>Security</label><select id="v3"><option>WPA</option><option>WEP</option><option>nopass</option></select>'
 :'<label>Full name</label><input id="v1"><label>Phone</label><input id="v2"><label>Website</label><input id="v3" value="https://zkshajj.com">';}
function payload(){const t=$('type').value;
 if(t==='url')return $('v1').value.trim();
 if(t==='wifi')return `WIFI:T:${$('v3').value};S:${$('v1').value};P:${$('v2').value};;`;
 return `BEGIN:VCARD\nVERSION:3.0\nFN:${$('v1').value}\nTEL:${$('v2').value}\nURL:${$('v3').value}\nEND:VCARD`;}
function make(){const data=payload();if(!data)return alert('Enter some content first.');
 let qr;for(let n=0;n<=40;n++){try{qr=qrcode(n,$('ecc').value);qr.addData(data);qr.make();break;}catch(e){if(n===40)return alert('Content too long for a QR code.');}}
 const size=+$('size').value,cv=$('cv');cv.width=size;cv.height=size;const ctx=cv.getContext('2d');
 const count=qr.getModuleCount(),cell=size/(count+8);
 ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);ctx.fillStyle='#000';
 for(let r=0;r<count;r++)for(let c=0;c<count;c++)if(qr.isDark(r,c))ctx.fillRect((c+4)*cell,(r+4)*cell,Math.ceil(cell),Math.ceil(cell));
 $('payload').textContent=data;}
function download(){const a=document.createElement('a');a.href=$('cv').toDataURL('image/png');a.download='qr-code.png';a.click();}
$('type').addEventListener('input',fields);fields();make();
