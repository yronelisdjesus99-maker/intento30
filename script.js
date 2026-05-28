const btnGaleria = document.getElementById("btnGaleria");
const btnConsejos = document.getElementById("btnConsejos");
const btnRegistro = document.getElementById("btnRegistro");

const btnHidratacion = document.getElementById("btnHidratacion");
const btnDefinicion = document.getElementById("btnDefinicion");
const btnProteccion = document.getElementById("btnProteccion");

const video = document.getElementById("miVideo");

function reproducirAudio(){
    video.muted = false;
    video.volume = 1;
    video.play();
}

const video = document.querySelector("video");

video.muted = false;
video.volume = 1;

btnGaleria.onclick = function(){
    document.getElementById("galeria").scrollIntoView({
        behavior: "smooth"
    });
};

btnConsejos.onclick = function(){
    document.getElementById("consejos").scrollIntoView({
        behavior: "smooth"
    });
};

btnRegistro.onclick = function(){
    document.getElementById("registro").scrollIntoView({
        behavior: "smooth"
    });
};

if(btnHidratacion){
    btnHidratacion.onclick = function(){
        document.getElementById("hidratacion").scrollIntoView({
            behavior: "smooth"
        });
    };
}

if(btnDefinicion){
    btnDefinicion.onclick = function(){
        document.getElementById("definicion").scrollIntoView({
            behavior: "smooth"
        });
    };
}

if(btnProteccion){
    btnProteccion.onclick = function(){
        document.getElementById("proteccion").scrollIntoView({
            behavior: "smooth"
        });
    };
}

const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function(e){
    e.preventDefault();
    mensaje.textContent = "¡Registro exitoso! Gracias por formar parte de Rizos Clean 💜";
    formulario.reset();
});