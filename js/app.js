console.log("Welcome to the Songs App!");
let songs
let currSong= new Audio()
let currFolder
async function getSong(folder) {

currFolder=folder;
const a = await fetch(`/${folder}/`)


let response = await a.text()
console.log(response)
let div=document.createElement('div')
div.innerHTML=response
songs=[]
let as=div.getElementsByTagName('a')
for (let i=0;i<as.length;i++) {
    element=as[i]
    if(element.href.endsWith('.mp3')) {
        songs.push(element.href.split(`/${folder}/`)[1])
    }
}


let songUL = document.querySelector(".songlist").getElementsByTagName("ul")[0]
    songUL.innerHTML = ""
    for (const song of songs) {
        songUL.innerHTML = songUL.innerHTML + `<li><img class="invert" width="34" src="/music.svg" alt="">
                            <div class="info">
                                <div> ${song.replaceAll("%20", " " )
                                          }</div>
                                <div>Harry</div>
                            </div>
                            <div class="playnow">
                                <span>Play Now</span>
                                <img class="invert" src="/play.svg" alt="">
                            </div> </li>`;
    }

 Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())

        })
    })

    return songs
}

const playMusic = (track, pause = false) => {
    currSong.src = `/${currFolder}/` + track
    if (!pause) {
        currSong.play();  
        play.src = "pause.svg" 
    }
    document.querySelector(".songinfo").innerHTML = decodeURI(track)
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00"

}
 async function main(){
    await getSong("songs/haryanvi")
    playMusic(songs[0],true);

    play.addEventListener("click",()=>{
    if(currSong.paused){
        currSong.play();
        play.src="pause.svg"
    }
    else{
        currSong.pause();
        play.src="play.svg"
    }

    
      

 })

}

 main()


