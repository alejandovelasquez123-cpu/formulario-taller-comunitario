// VALIDACIÓN
const form = document.getElementById("formularioInscripcion");
const mensajeGeneral = document.getElementById("mensajeGeneral");

form.addEventListener("submit", function(e){
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();

    if(nombre === "" || correo === ""){
        mensajeGeneral.textContent = "Completa los campos";
        mensajeGeneral.className = "mensaje-general error";
    } else {
        mensajeGeneral.textContent = "Enviado correctamente";
        mensajeGeneral.className = "mensaje-general exito";
    }
});

// CHISPAS
const canvas = document.getElementById("canvasChispas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particulas = [];

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
// CHISPAS AUTOMÁTICAS
function crearParticulas() {
    for (let i = 0; i < 3; i++) {
        particulas.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 1,
            speedY: (Math.random() - 0.5) * 1,
            life: 150
        });
    }
}

// Genera chispas constantemente
setInterval(crearParticulas, 100);document.addEventListener("mousemove", e => {
    for(let i=0;i<5;i++){
        particulas.push({
            x:e.clientX,
            y:e.clientY,
            size:Math.random()*3,
            speedX:(Math.random()-0.5)*2,
            speedY:(Math.random()-0.5)*2,
            life:100
        });
    }
});

function animar(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    particulas.forEach((p,i)=>{
        p.x+=p.speedX;
        p.y+=p.speedY;
        p.life--;

        ctx.fillStyle="blue";
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fill();

        if(p.life<=0) particulas.splice(i,1);
    });

    requestAnimationFrame(animar);
}

animar();