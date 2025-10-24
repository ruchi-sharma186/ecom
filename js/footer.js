document.addEventListener("DOMContentLoaded",function(){
    fetch("./footer.html")
    .then(res=>res.text())
    .then(data=>{
        document.getElementById("footers").innerHTML =data;
    })
    .catch(error=> {
    console.error('This was a problem with the fetch operation:');
    });
});  


