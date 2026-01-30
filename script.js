let button= document.getElementById("btn");
button.addEventListener("click", ()=>{
    let text= document.getElementById("text").value;
    if (text.trim()=== ""){
        alert("please enter something!");
        return;
    }
    let speech= new SpeechSynthesisUtterance(text);
    speech.lang="en-US";
    speech.pitch=1;
    speech.rate=1;
    window.speechSynthesis.speak(speech);
})