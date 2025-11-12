export class Series {
  static fibonacci(n){
    if (!Number.isInteger(n) || n < 1) throw new Error('n debe ser entero >= 1');
    if (n <= 2) return 1;
    let a=1n,b=1n,c=1n,d=0n; let r1=1n,r2=0n,r3=0n,r4=1n; let e=BigInt(n-2);
    const mul=(x1,x2,x3,x4,y1,y2,y3,y4)=>([
      x1*y1+x2*y3, x1*y2+x2*y4, x3*y1+x4*y3, x3*y2+x4*y4,
    ]);
    while(e>0n){ if(e&1n){[r1,r2,r3,r4]=mul(r1,r2,r3,r4,a,b,c,d);} [a,b,c,d]=mul(a,b,c,d,a,b,c,d); e>>=1n; }
    const val=r1+r2; const maxSafe=BigInt(Number.MAX_SAFE_INTEGER);
    return val<=maxSafe? Number(val): val;
  }
  static nth(n){ return Series.fibonacci(n); }
}
