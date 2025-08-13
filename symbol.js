let x=prompt("enter no.of rows for star");
let y=prompt("enter no.of columns for stars");
let z='';
x=Number(x);
y=Number(y);
for(let i=1;i<=x;i++){
    for(let j=1;j<=y;j++){
        z+='* ';
    }
    z+='\n'
}
document.getElementById('res').textContent=z;