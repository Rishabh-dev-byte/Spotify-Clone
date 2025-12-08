console.log("Welcome to the Songs App!");
let songs
let currSong= new Audio()
let currFolder
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}
async function getSong(folder) {

currFolder=folder;
const a = await fetch(`/${folder}/`)


let response = await a.text()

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
        songUL.innerHTML = songUL.innerHTML + `<li><img class="invert" width="34" src="img/music.svg" alt="">
                            <div class="info">
                                <div> ${song.replaceAll("%20", " " )
                                          }</div>
                                <div>Harry</div>
                            </div>
                            <div class="playnow">
                                <span>Play Now</span>
                                <img class="invert" src="img/play.svg" alt="">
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
        play.src = "img/pause.svg" 
    }
    document.querySelector(".songinfo").innerHTML = decodeURI(track)
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00"

}
async function displayAlbums() {
    console.log("displaying albums")
    let a = await fetch(`/songs/`)
    let response = await a.text();
    let div = document.createElement("div")
    div.innerHTML = response;
    let anchors = div.getElementsByTagName("a")
    let cardcomponent= document.querySelector(".cardcomponent")
    if (!cardcomponent) {
    console.error("Element .cardcomponent not found in DOM.");
    return; // prevent crash
}
    let array = Array.from(anchors)
    console.log(array)
    for (let index = 0; index < array.length; index++) {
        const e = array[index]; 
       if (e.href.includes("/songs/")){
            let folder = e.href.split("/").slice(-1)[0]
            console.log(folder)
            // Get the metadata of the folder
            let a = await fetch(`/songs/${folder}/info.json`) 
            let response = await a.json(); 
            cardcomponent.innerHTML= cardcomponent.innerHTML + `<div class="card" data-folder = "${folder}">
                    <div class="play">
                        <img src="img/play.svg" alt="play" class=""/>
                    </div>
                    <img src="https://images.unsplash.com/photo-1764377723223-2353064702b1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" width="100px" height="100px" alt="playlist"/>
                    <h2>
                        ${response.title}
                    </h2>
                 <p1>
                     ${response.description}
                 </p1>
                </div>`
        }
    }


Array.from(document.getElementsByClassName("card")).forEach(e => { 
        e.addEventListener("click", async item =>{
            console.log("Fetching Songs")
            songs = await getSong(`songs/${item.currentTarget.dataset.folder}`)  
            playMusic(songs[0])
        })
    })
}
 async function main(){
    await getSong("songs/haryanvi");
    playMusic(songs[0],true);
      
     await displayAlbums();

    play.addEventListener("click",()=>{
    if(currSong.paused){
        currSong.play();
        play.src="img/pause.svg"
    }
    else{
        currSong.pause();
        play.src="img/play.svg"
    }
     })
    currSong.addEventListener("timeupdate", () => {
            document.querySelector(".songtime").innerHTML= `${secondsToMinutesSeconds(currSong.currentTime)} / ${secondsToMinutesSeconds(currSong.duration)}`
            document.querySelector(".circle").style.left = (currSong.currentTime / currSong.duration) * 100 + "%";
    })

    

    document.querySelector(".seekbar").addEventListener("click",(e) => {
        let percent=(e.offsetX / e.target.getBoundingClientRect().width)*100;
         document.querySelector(".circle").style.left= percent +"%";
         currSong.currentTime= (currSong.duration*percent)/100;


    })
    document.querySelector(".volume").getElementsByTagName("input")[0].addEventListener("click",(e)=>{
        currSong.volume= parseInt(e.target.value)/100
        if(currSong.volume <= 0){
          document.querySelector(".volume").getElementsByTagName("img")[0].src = "img/mute.svg";

        }
        else{
             document.querySelector(".volume").getElementsByTagName("img")[0].src = "img/volume.svg";

        }
    })

document.querySelector(".volume").getElementsByTagName("img")[0].addEventListener("click",(e) =>{
    if (volume.src.includes("img/volume.svg")) {
    volume.src = "img/mute.svg";
    currSong.volume = 0;
    document.querySelector(".volume input").value = 0;
}
else {
    volume.src = "img/volume.svg";
    currSong.volume = 0.1;
    document.querySelector(".volume input").value = 10;
}

})
previous.addEventListener("click",()=>{
    
    currSong.pause()
    let index=songs.indexOf(currSong.src.split("/").slice(-1)[0])
    if((index-1)>=0){
        playMusic(songs[index-1])

    }
})
next.addEventListener("click",()=>{
    console.log("clicked")
     currSong.pause()
    let index=songs.indexOf(currSong.src.split("/").slice(-1)[0])
    if((index+1)<(songs.length)){
        playMusic(songs[index+1])

    }
})


}

main()


