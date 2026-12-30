function js(a,b,c,n){
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  let sum=0;
  for(let k=0;k<n;k++)sum+=a[i*n+k]*b[k*n+j];
  c[i*n+j]=sum;
 }
}
const el=id=>document.getElementById(id);
el('run').onclick=async()=>{
 el('run').disabled=el('save').disabled=true;
 el('rows').innerHTML=el('chart').innerHTML='';
 try{
 const response = await fetch('matrix.wasm');
const bytes = await response.arrayBuffer();

const imports = {
    env: {
        abort: function() {
            throw new Error("WebAssembly execution aborted");
        }
    }
};

const result = await WebAssembly.instantiate(bytes, imports);
const w = result.instance.exports;
 const size=384*384, base=w.buffer(size*24), results=[];
 let csv='n,trial,js_ms,wasm_ms,wasm_with_copies_ms\n';
 for(const n of [32,96,192,384]){
 el('statusText').textContent='Running '+n+' × '+n;
 await new Promise(r=>setTimeout(r,40));
 const len=n*n, array=()=>new Float64Array(len);
 const a=array(),b=array(),c=array(),out=array();
 for(let i=0;i<len;i++){a[i]=i%17;b[i]=(i*7)%23}
 const [x,y,z]=[0,1,2].map(i=>new Float64Array(w.memory.buffer,base+i*size*8,len));
 const kernel=()=>w.multiply(x.byteOffset,y.byteOffset,z.byteOffset,n);
 const tasks=[()=>js(a,b,c,n),kernel,()=>{x.set(a);y.set(b);kernel();out.set(z)}];
 tasks[2]();tasks[0]();tasks[1]();
 const times=[[],[],[]],count=Math.max(1,Math.ceil(3000000/n**3));
 for(let t=0;t<7;t++){
 for(let j=0;j<3;j++){
 const i=(j+t)%3,fn=tasks[i],start=performance.now();
 for(let k=0;k<count;k++)fn();
 times[i].push((performance.now()-start)/count);
 }
 csv+=[n,t+1,...times.map(v=>v[t])].join(',')+'\n';
 }
 if(!c.every((v,i)=>v===out[i]&&v===z[i]))throw Error('Output mismatch');
 const med=times.map(v=>v.sort((a,b)=>a-b)[3]);
 results.push([n,med]);
 el('rows').innerHTML+='<tr><td>'+n+' × '+n+'</td>'+med.map(v=>'<td>'+v.toFixed(4)+'</td>').join('')+'<td>Yes</td></tr>';
 }
 el('chart').innerHTML='<h3>Time relative to the slowest method at each size</h3>'+results.map(([n,m])=>'<div><b>'+n+' × '+n+'</b>'+m.map((v,i)=>'<br><span style="background:'+['#2463ad','#078477','#c47c20'][i]+';width:'+60*v/Math.max(...m,0.00001)+'%"></span>'+['JS','WASM','WASM + copies'][i]).join('')+'</div>').join('');
 el('statusText').textContent='Complete · All outputs match';
 el('save').disabled=false;
 el('save').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='results.csv';a.click()};
 }catch(e){el('statusText').textContent=e.message}finally{el('run').disabled=false}
};
