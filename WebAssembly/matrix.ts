export function buffer(size:i32):usize { return heap.alloc(size); }
export function multiply(a:usize,b:usize,c:usize,n:i32):void {
 for(let i:i32=0;i<n;i++) for(let j:i32=0;j<n;j++){
  let sum:f64=0;
  for(let k:i32=0;k<n;k++) sum+=load<f64>(a+8*(i*n+k))*load<f64>(b+8*(k*n+j));
  store<f64>(c+8*(i*n+j),sum);
 }
}
