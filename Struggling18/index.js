let a=[1,2,3,4,5,6,7,8,9,10];
async function multuplyByTwo(num){
    let promise = new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve(num*2);
        }, 500);})}
 async function main(){   
for (let i=0; i<a.length; i++){
    let result = await multuplyByTwo(JSON.parse(a[i]));
    console.log(result);
}
 }