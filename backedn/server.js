const p1 = new Promise((res,rej)=>{
   setTimeout(() => {
      console.log('i am resolved');
      res('i am resolved')
   }, 2000);
})
p1.then((value)=>{
   console.log(value);
})