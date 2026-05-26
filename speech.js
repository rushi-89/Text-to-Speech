const synth=window.speechSynthesis;
let voices=[];
const voiceSelect=document.getElementById("voiceselect");
const textinput=document.getElementById("textInput");
const speakBtn=document.getElementById("speakbtn");
const stopBtn=document.getElementById("stopbtn");
const speedSlider=document.getElementById("rate");
const pitchSlider = document.getElementById("pitch");
const status =document.getElementById("status");
const statusText =document.getElementById("statustext");

function loadVoices(){
    voices = synth.getVoices();
    if(voices.length===0){
        return;
    }
   
voiceSelect.innerHTML="";

voices.forEach((voice,index)=>{
const option = document.createElement("option");

option.value = index;

option.textContent=`${voice.name} (${voice.lang})`;

voiceSelect.appendChild(option);
});
}




function speak(){
    
   const text = textinput.value.trim();

   if(!text){
    alert("please enter the text !");
    return ;
   }

   const utterance = new SpeechSynthesisUtterance(text);

   const selectedVoiceIndex = voiceSelect.value;
   if(selectedVoiceIndex!==""){
    utterance.voice = voices[selectedVoiceIndex];
    
   }
   utterance.rate=parseFloat(speedSlider.value);
    utterance.pitch=parseFloat(pitchSlider.value);
    utterance.volume=1.0;

    utterance.onstart=()=>{
        status.classList.add("speaking");
        statusText.textContent="Speaking....";
        speakBtn.disabled=true;
        stopBtn.disabled=false;
    };

    utterance.onend=()=>{
        status.classList.remove("speaking");
        statusText.textContent="Ready";
        speakBtn.disabled=false;
        stopBtn.disabled=true;
    };

    utterance.onerror=(event)=>{
        console.log("Speech synnthesis error: ",event);
        statusText.textContent="Error occured";
        speakBtn.disabled=false;
        stopBtn.disabled=true;
    };

    if(synth.speaking){
        synth.cancel();
    }

    synth.speak(utterance);


}

function stop(){
    synth.cancel();
    status.classList.remove("speaking");
    statusText.textContent="Stopped";
    speakBtn.disabled=false;
    stopBtn.disabled=true;

}

function init(){
   loadVoices();
   synth.addEventListener("voiceschanged",loadVoices);
   speakBtn.addEventListener("click",speak);
   stopBtn.addEventListener("click",stop);
   stopBtn.disabled=true;
}

document.addEventListener("DOMContentLoaded",init);





