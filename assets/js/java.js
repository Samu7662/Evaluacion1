precio1= 45000
cantidad1 = 0
precio2 = 10000
cantidad2= 0
precio3 = 7700
cantidad3 = 0
precio4 = 20000
cantidad4= 0
precio5= 5750
cantidad5 = 0
precio6= 53990
cantidad6= 0
total = 0

precioSpan1 = document.querySelector("#precioElden")
precioSpan1.innerHTML = precio1
cantidadSpan1 = document.querySelector("#cantidadElden");
cantidadSpan1.innerHTML = cantidad1;
totalSpan = document.querySelector("#TotalPagar");
totalSpan.innerHTML = total;
BotSum1 = document.querySelector("#btnSumarElden")
BotRest1 = document.querySelector("#btnRestarElden")


function actualizarTotal() {
    total = (cantidad1 * precio1) + (cantidad2 * precio2) + (cantidad3 * precio3)+ (cantidad4 * precio4) + (cantidad5 * precio5)+(cantidad6*precio6);
    totalSpan.innerHTML = total;
}



function sumarElden(){
    cantidad1 = cantidad1 + 1;
    cantidadSpan1.innerHTML = cantidad1;
    actualizarTotal();
}
function restarElden(){
    if (cantidad1 > 0){
        cantidad1 = cantidad1 - 1;
        cantidadSpan1.innerHTML = cantidad1;
        actualizarTotal();
    }
}

BotSum1.addEventListener("click", sumarElden);
BotRest1.addEventListener("click", restarElden);


precioSpan2 = document.querySelector("#precioSilkSong")
precioSpan2.innerHTML = precio2
cantidadSpan2 = document.querySelector("#cantidadSilkSong");
cantidadSpan2.innerHTML = cantidad2;
BotSum2 = document.querySelector("#btnSumarSilkSong")
BotRest2 = document.querySelector("#btnRestarSilkSong")

function sumarSilkSong(){
    cantidad2 = cantidad2 + 1;
    cantidadSpan2.innerHTML = cantidad2;
    actualizarTotal();
}
function restarSilkSong(){
    if (cantidad2 > 0){
        cantidad2 = cantidad2 - 1;
        cantidadSpan2.innerHTML = cantidad2;
        actualizarTotal();
    }
}

BotSum2.addEventListener("click", sumarSilkSong);
BotRest2.addEventListener("click", restarSilkSong);


precioSpan3 = document.querySelector("#precioForest")
precioSpan3.innerHTML = precio3
cantidadSpan3 = document.querySelector("#cantidadForest");
cantidadSpan3.innerHTML = cantidad3;
BotSum3 = document.querySelector("#btnSumarForest")
BotRest3 = document.querySelector("#btnRestarForest")


function sumarForest(){
    cantidad3 = cantidad3 + 1;
    cantidadSpan3.innerHTML = cantidad3;
    actualizarTotal();
}
function restarForest(){
    if (cantidad3 > 0){
        cantidad3 = cantidad3 - 1;
        cantidadSpan3.innerHTML = cantidad3;
        actualizarTotal();
    }
}

BotSum3.addEventListener("click", sumarForest);
BotRest3.addEventListener("click", restarForest);


precioSpan4 = document.querySelector("#precioMC")
precioSpan4.innerHTML = precio4
cantidadSpan4 = document.querySelector("#cantidadMC");
cantidadSpan4.innerHTML = cantidad4;
BotSum4 = document.querySelector("#btnSumarMC")
BotRest4 = document.querySelector("#btnRestarMC")

function sumarMC(){
    cantidad4 = cantidad4 + 1;
    cantidadSpan4.innerHTML = cantidad4;
    actualizarTotal();
}
function restarMC(){
    if (cantidad4 > 0){
        cantidad4 = cantidad4 - 1;
        cantidadSpan4.innerHTML = cantidad4;
        actualizarTotal();
    }
}

BotSum4.addEventListener("click", sumarMC);
BotRest4.addEventListener("click", restarMC);



precioSpan5 = document.querySelector("#precioTerraria")
precioSpan5.innerHTML = precio5
cantidadSpan5 = document.querySelector("#cantidadTerraria");
cantidadSpan5.innerHTML = cantidad5;
BotSum5 = document.querySelector("#btnSumarTerraria")
BotRest5 = document.querySelector("#btnRestarTerraria")

function sumarTerraria(){
    cantidad5 = cantidad5 + 1;
    cantidadSpan5.innerHTML = cantidad5;
    actualizarTotal();
}
function restarTerraria(){
    if (cantidad5 > 0){
        cantidad5 = cantidad5 - 1;
        cantidadSpan5.innerHTML = cantidad5;
        actualizarTotal();
    }
}

BotSum5.addEventListener("click", sumarTerraria);
BotRest5.addEventListener("click", restarTerraria);


precioSpan6 = document.querySelector("#precioRed")
precioSpan6.innerHTML = precio6
cantidadSpan6 = document.querySelector("#cantidadRed");
cantidadSpan6.innerHTML = cantidad6;
BotSum6 = document.querySelector("#btnSumarRed")
BotRest6 = document.querySelector("#btnRestarRed")

function sumarRed(){
    cantidad6 = cantidad6 + 1;
    cantidadSpan6.innerHTML = cantidad6;
    actualizarTotal();
}
function restarRed(){
    if (cantidad6 > 0){
        cantidad6 = cantidad6 - 1;
        cantidadSpan6.innerHTML = cantidad6;
        actualizarTotal();
    }
}

BotSum6.addEventListener("click", sumarRed);
BotRest6.addEventListener("click", restarRed);