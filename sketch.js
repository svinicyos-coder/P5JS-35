function setup() {
  createCanvas(400, 400);
}
let xJogador1= 0;
let xJogador2= 0;

function draw() {
  ativajogo()
  desenhajogadores()
  desenhalinhadedechegada()
  verificarjogador()
}
  
 function ativajogo(){
  if(focused== true){
    background(220);
  } else {
    background("#4D7697");
  }
  }
  
 function desenhalinhadedechegada()  {
    fill("white")
    rect(350,0,10,400)
    fill("black")
    for(let yAtual =0; yAtual <400; yAtual+=20)
    { rect(350,yAtual,10,10)
    }
 }
    function desenhajogadores() {
    textSize(40)
    text("🚘",xJogador1,100)
    text("🚔",xJogador2 , 200)
    }  
      
    
       
    xJogador1 = xJogador1+random(4)
  xJogador2 = xJogador2+random(4)