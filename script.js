const music = document.getElementById("bgMusic");

music.volume = 0.25; // 30% volume

if (localStorage.getItem("playMusic") === "true") {
    music.play().catch(error => {
        console.log("Autoplay blocked:", error);
    });

    localStorage.removeItem("playMusic");
}

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
},{
    threshold:0.2
});

document.querySelectorAll("section").forEach(section=>{
    section.classList.add("hidden");
    observer.observe(section);
});


const letter=document.getElementById("letter");

const text=letter.innerHTML;

letter.innerHTML="";

let i=0;

function type(){

    if(i<text.length){

        letter.innerHTML+=text.charAt(i);
        i++;

        setTimeout(type,45);

    }

}

const letterObserver=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            type();
            letterObserver.disconnect();

        }

    });

});

letterObserver.observe(letter);


const fireflyContainer = document.getElementById("fireflies");

for(let i = 0; i < 18; i++){

    const firefly = document.createElement("span");

    firefly.classList.add("firefly");

    firefly.style.left = Math.random()*100 + "%";
    firefly.style.top = Math.random()*100 + "%";

    const size = Math.random()*4 + 3;

    firefly.style.width = size + "px";
    firefly.style.height = size + "px";

    firefly.style.animationDuration =
        (12 + Math.random()*10) + "s, " +
        (15 + Math.random()*20) + "s";

    firefly.style.animationDelay =
        "-" + Math.random()*20 + "s";

    fireflyContainer.appendChild(firefly);

}