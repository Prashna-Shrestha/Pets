const btn=document.getElementById("check");
const input=document.getElementById("happiness");
const result=document.getElementById("result");
const count= document.getElementById("count");
   let petcount= 0;
   btn.addEventListener("click", ()=>{
    const value=Number(input.value);
    if(isNaN(value)|| value<0 || value>100){
        result.textContent="please enter a vaild number between 0 to 100.";
        return;
    }
    if(value>=90){
        result.textContent=" 🐾 your pet feels happy! ";
    } else if(value>=70) {
        result.textContent=" 🐾 your pet feels clam!";
    } else if(value>=40){
        result.textContent=" 🐾 your pet feels normal!";
    }else {
        result.textContent=" 🐾 your pet feels sad!";
    }
    petcount++;
    count.textContent=`Pets checked so far: ${petcount}`;
    input.value="";
   });