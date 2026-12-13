let drops = [];
// let squares = [];
// let hihatBoxes = [];

//
let chord0 = document.querySelector("#chord0");
let chord1 = document.querySelector("#chord1");
let chord2 = document.querySelector("#chord2");
let chord3 = document.querySelector("#chord3");
let chord4 = document.querySelector("#chord4");
let chord5 = document.querySelector("#chord5");
let chord6 = document.querySelector("#chord6");
let chord7 = document.querySelector("#chord7");


const VOLUME = "n_0_222";
let volumeSlider;

let loadPatchButton;
let startPatchButton;
 const startPatch = document.querySelector("#startpatch")

let currentlyPlaying = false;

const PD = {
    n_0_88: 'hihat',
    n_0_54: 'chord'
}

class Drop {
    constructor(x, y, shapeType){
        this.x = x;
        this.y = y;
        this.size = random(10, 30);
        this.opacity = 255;
        this.shape = shapeType;
    }

    getShape(){
        switch(this.shape){
            case "circle":
                ellipse(this.x, this.y, this.size, this.size);
                return;
            case "square":
                rect(this.x, this.y, this.size, this.size);
                return;
            default:
                return;

        }
    }

    display(){
        stroke();
        noFill();
        this.getShape();
        // ellipse(this.x, this.y, this.size, this.size);
    }

    update(){
        this.size-= 0.25;
    }

}

chord0.addEventListener("change", () => {
    this.checked = !this.checked;
    sendMsgToWebPd('n_0_28', '0', ['bang']);
    if(this.checked){
        console.log("checked");
    } else{
        console.log("not checked");
    }
})

chord1.addEventListener("change", () => {
    this.checked = !this.checked;
    sendMsgToWebPd('n_0_30', '0', ['bang']);
    if(this.checked){
        console.log("checked");
    } else{
        console.log("not checked");
    }
})

chord2.addEventListener("change", () => {
    this.checked = !this.checked;
    sendMsgToWebPd('n_0_32', '0', ['bang']);
    if(this.checked){
        console.log("checked");
    } else{
        console.log("not checked");
    }
})

chord3.addEventListener("change", () => {
    this.checked = !this.checked;
    sendMsgToWebPd('n_0_34', '0', ['bang']);
    if(this.checked){
        console.log("checked");
    } else{
        console.log("not checked");
    }
})

chord4.addEventListener("change", () => {
    this.checked = !this.checked;
    sendMsgToWebPd('n_0_36', '0', ['bang']);
    if(this.checked){
        console.log("checked");
    } else{
        console.log("not checked");
    }
})

chord5.addEventListener("change", () => {
    this.checked = !this.checked;
    sendMsgToWebPd('n_0_38', '0', ['bang']);
    if(this.checked){
        console.log("checked");
    } else{
        console.log("not checked");
    }
})

chord6.addEventListener("change", () => {
    this.checked = !this.checked;
    sendMsgToWebPd('n_0_40', '0', ['bang']);
    if(this.checked){
        console.log("checked");
    } else{
        console.log("not checked");
    }
})

chord7.addEventListener("change", () => {
    this.checked = !this.checked;
    sendMsgToWebPd('n_0_42', '0', ['bang']);
    if(this.checked){
        console.log("checked");
    } else{
        console.log("not checked");
    }
})

//n_0_30
// n_0_32
// n_0_34
// n_0_36
// n_0_38
// n_0_40
// n_0_42

startPatch.addEventListener("click", () => {
    currentlyPlaying = !currentlyPlaying;
    sendMsgToWebPd('n_0_201', '0', ['bang'])
        if(currentlyPlaying){
            startPatch.textContent = "Pause Patch";
            
        } else {
            startPatch.textContent = "Play Patch";
        }
    })

function adjustVolume(){
    sendMsgToWebPd(VOLUME, "0", [volumeSlider.value()]);
}

function onPdMessage(nodeId, message){
    const name = PD[nodeId]
    if(!name) return;

    if(name === "chord"){
        let newDrop1 = new Drop(random(0, width), random(0, height), "circle");
        let newDrop2 = new Drop(random(0, width), random(0, height), "circle");
        let newDrop3 = new Drop(random(0, width), random(0, height), "circle");
        drops.push(newDrop1);
        drops.push(newDrop2);
        drops.push(newDrop3);
    }
    if(name === "hihat"){
      let newDrop = new Drop(random(0, width), random(0, height), "square");
      drops.push(newDrop);
    }
}

function setup() {
    createCanvas(800, 600);
    volumeSlider = select("#volumeSlider");
    volumeSlider.input(adjustVolume);

    loadPatchButton = select("#start");
    startPatchButton = select("#startpatch");
    loadPatchButton.mousePressed(() => {
        startPatchButton.show();
    })

}

function draw() {
    background(220);
    // newDrop.display();
    // newDrop.update();
    for(let i = 0; i < drops.length; i++){
        drops[i].display();
        drops[i].update();

        if(drops[i].size <= 0){
            drops.splice(i, 1);
        }

    }

}

function keyPressed(){
    if(key === ' '){
        let newDrop = new Drop(random(0, width), random(0, height));

        drops.push(newDrop);

    }   
}