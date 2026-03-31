const image = document.getElementById("image");
const text1 = document.getElementById("text1");
const text2 = document.getElementById("text2");
const buttonsDiv = document.getElementById("buttons");
let music = new Audio();

class Scene {
    constructor(imagePath, text1, text2){
        this.imagePath = imagePath;
        this.text1 = text1;
        this.text2 = text2;
        this.children = [];
    }

    setChildren(children){
        this.children = children;
    }

    renderScene(){
        image.src = this.imagePath;
        text1.innerHTML = this.text1;
        text2.innerHTML = this.text2;

        buttonsDiv.innerHTML = ""
        for(let i = 0; i < this.children.length; i++){
            let newButton = document.createElement('button');
            newButton.innerHTML = "Option " + (i + 1);
            newButton.addEventListener("click", () => this.children[i].renderScene());
            newButton.addEventListener("click", () => this.exitScene());
            buttonsDiv.appendChild(newButton);
        }
    }

    exitScene(){

    }
}

class MusicScene extends Scene{
    constructor(imagePath, text1, text2, audioPath){
        super(imagePath, text1, text2);
        this.audioPath = audioPath;
    }

    renderScene(){
        super.renderScene();
        music = new Audio(this.audioPath);
        music.play();
    }

    exitScene(){
        super.exitScene();
        music.pause();
    }
}

let introScene = new Scene("eldenRingImage.jpg", "Grace Found", "Make changes to your character here");

let maleniaScene = new Scene("maleniaBladeOfMiquella.jpg", "I am Malenia, Blade of Miquella", "I have never known defeat");

let radahnScene = new MusicScene("radahnImage.jpg", "Former legend", "Lost to rot", "Dreamy_20Flashback.mp3")

introScene.setChildren([maleniaScene, radahnScene]);
maleniaScene.setChildren([introScene]);
radahnScene.setChildren([introScene]);

introScene.renderScene();