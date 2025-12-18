const pianokeys = document.querySelectorAll(".piano-keys .key");
let audio = new Audio("tunes/a.wav");
let volumeslider = document.querySelector(".volume-slider input")
let keycheckbox = document.querySelector(" .key-checkbox input")
const playTune = (key) => {
    const clickedkey = document.querySelector(`[data-key="${key}"]`);
    if (!clickedkey) return;

    audio.src = `tunes/${key}.wav`;
    audio.play();

    clickedkey.classList.add("active");
    setTimeout(() => {
        clickedkey.classList.remove("active");
    }, 150);
};

pianokeys.forEach(key => {
    key.addEventListener("click", () => playTune(key.dataset.key));
    // console.log(key.dataset.key);A

});
const handlevolume = (e)=>{
    audio.volume = e.target.value;
}
const showhidekeys = ()=>{
    pianokeys.forEach(key => key.classList.toggle("hide"))
}
const pressedkey = (e) => {
    playTune(e.key)
}
volumeslider.addEventListener("input",handlevolume);
keycheckbox.addEventListener("click",showhidekeys);
document.addEventListener("keydown", pressedkey);