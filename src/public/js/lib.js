

window.onload = function () {
  pagination();
};
/*add logic pagination to sensor table*/
function pagination()
{
    const pagination = document.getElementById("pagination");
    const preBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const currentValue = document.getElementById("currentValue");
    
    if(preBtn !== undefined && preBtn !== null)
    {
        
        preBtn.addEventListener('click', () => {
        var num = parseInt(currentValue.innerText);
       
        num--;
        if(num<0)
            num = 0;
        currentValue.innerText = num;
        preBtn.setAttribute("href", "/sensors/index/"+ num);
        
       });
    }

    if(nextBtn !== undefined && nextBtn !== null)
    {
        
        nextBtn.addEventListener('click', () => {
        var num = parseInt(currentValue.innerText);
        
        num++;
        currentValue.innerText = num;
        nextBtn.setAttribute("href", "/sensors/index/"+ num);
        
       });
    }
    

}