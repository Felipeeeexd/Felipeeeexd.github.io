const PASSWORD="080525";
let input="";
let index=0;

const dots = document.querySelectorAll(".dot");

const poems=[
"Te pienso incluso cuando no quiero, te imagino en cada instante, en cada lugar donde mis ojos no te ven, y aun así siento que estás aquí, que tu mirada tierna me atraviesa y tu sonrisa ilumina mis pensamientos. No es obsesión que lastima, es amor que se queda, que crece, que encuentra paz en cada parte de ti y se siente en casa solo porque tú existes.",
"Cuando sonríes, todo cambia. El mundo parece detenerse, como si el tiempo mismo quisiera admirarte y yo quedo atrapado, marcando cada línea de tu cara, cada gesto que hace que mi corazón se acelere sin permiso. No hay necesidad de palabras; solo tu risa, tu luz, y la forma en que tu mirada me encuentra aunque no hablemos es suficiente para perderme y querer quedarme así para siempre.",
"Hay algo sagrado en ti, en cómo apareces en mi vida y conviertes todo lo común en especial. Tus ojos son templos donde me refugio, y tu sonrisa, un milagro que me recuerda que todo lo que necesito está frente a mí. Te amo con devoción silenciosa, sin exigir, sin esperar, solo observando cómo la belleza puede ser tan simple y perfecta y cómo tú eres todo eso y más, sin siquiera intentarlo.",
"Cada gesto tuyo me hipnotiza, cada movimiento me habla de ti. Tu manera de mirar, de pensar, de existir sin darte cuenta de lo que provocas en mí me hace amarte de formas que no sabía que podían existir. No hay prisa en este amor, solo la necesidad de estar cerca, de contemplarte, de sentir que el universo entero me puso frente a ti y que jamás quiero soltarlo.",
"Me gusta esta obsesión silenciosa: pensarte antes de dormir, imaginarte cuando no estás, elegirte incluso cuando nadie me ve. No es una cadena ni un dolor; es un hilo invisible que me ata a tu esencia, a tu risa, a la manera en que tu mirada puede transformar un día gris en algo cálido y eterno. Y yo lo abrazo, lo celebro, porque tú eres la causa de todo esto y no quiero que se acabe nunca.",
"Tu belleza no necesita adornos; es natural, pura, sagrada. Cuando te miro, siento que el mundo se vuelve más amable, más ligero, más posible. Cada sonrisa tuya es un refugio, cada gesto una oración silenciosa que me recuerda que todo en ti merece ser amado, respetado, admirado y que yo tendré la suerte de hacerlo cada día, sin interrupción, sin miedo, sin fin.",
"Si la ternura tuviera un rostro, sería el tuyo. Si la calma tuviera un sonido, sería tu voz cuando me miras. Y si el amor tuviera un hogar, sería cada instante contigo: la forma en que tus ojos se encuentran con los míos, la manera en que tu sonrisa me atrapa sin que pueda escapar. Todo en ti me enseña a amar, a esperar, a cuidar, y a descubrir que este amor es la devoción más hermosa que jamás haya sentido.",
"Amarte es un acto diario, una ceremonia silenciosa. No importa dónde estés, mi corazón te encuentra, mi pensamiento se inclina hacia ti, y todo lo que hago parece girar en torno a tu existencia. Es una obsesión dulce, luminosa, que no lastima, que no encierra, solo envuelve, protege y celebra todo lo que eres y todo lo que serás. No hay otro camino que no sea amarte y hacerlo con todo lo que soy.",
"Cuando te veo, siento que todo tiene sentido, que cada error, cada espera, cada sueño me llevó a este momento, donde tu sonrisa es la luz que guía mis pasos, y tu mirada tierna, la brújula que me hace encontrarme a mí mismo y a ti, en un solo lugar, en un solo instante que quiero repetir eternamente.",
"Si la belleza tuviera un nombre, sería el tuyo. Si la ternura tuviera un color, sería tu luz en mi vida, y si la devoción tuviera un latido, sería el mío cada vez que pienso en ti. Porque todo en ti merece amor, todo en ti merece un recuerdo, y yo quiero ser ese amor, ese recuerdo, esa presencia constante que no se va y que te acompaña sin que tengas que pedirlo."
];

const images=[
"https://i.pinimg.com/736x/2c/d5/5c/2cd55c0d470e484c0e7d0124bccef95d.jpg",
"https://i.pinimg.com/736x/b3/ee/79/b3ee790106910670deeaa0ed4a04d1e4.jpg",
"https://i.pinimg.com/1200x/ad/33/96/ad33969681837f9975a4efa51d1335e2.jpg",
"https://i.pinimg.com/736x/fd/ac/6a/fdac6a3eb96fee0c8d74aa26d4e3308d.jpg",
"https://i.pinimg.com/474x/cf/05/a5/cf05a59a3f621b00c90415b8a63283bd.jpg",
"https://i.pinimg.com/736x/41/36/f4/4136f4517e92e43e070ebda7233f5c8e.jpg",
"https://i.pinimg.com/736x/2d/c8/5b/2dc85b189c2be921b3dfe46aa0c5a9c6.jpg",
"https://i.pinimg.com/736x/40/0d/1e/400d1eee8e39511806aa6395d6deb796.jpg",
"https://i.pinimg.com/736x/48/56/70/4856700c65404988609cd795edb859de.jpg",
"https://i.pinimg.com/736x/90/1c/96/901c9618a20ad335ca5fb9449581d455.jpg"
];

function press(n){
  if(input.length<6){
    input+=n;
    updateDots();
  }
  if(input.length===6 && input===PASSWORD){
    show('main');
  }
}

function del(){
  input=input.slice(0,-1);
  updateDots();
}

function updateDots(){
  dots.forEach((dot,i)=>{
    if(i<input.length){
      dot.classList.add("filled");
    }else{
      dot.classList.remove("filled");
    }
  });
}

function show(id){
  document.querySelectorAll('.screen')
    .forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goPoems(){
  index=0;
  show('poems');
  render();
}

function render(){
  if(index >= poems.length){
    show('end');
    return;
  }

  document.getElementById("title").innerText = `Mis poemitas para tu`;
  document.getElementById("position").innerText = `(${index+1}/10)`;
  document.getElementById("content").innerText = poems[index];
  document.getElementById("image-placeholder").innerHTML = `<img src="${images[index]}" alt="Imagen del poema" style="width:150px; height:150px; border-radius:14px;">`;
}

function next(){
  if(index < poems.length){
    index++;
    render();
  }
}

function prev(){
  if(index > 0){
    index--;
    render();
  }
}

function backMain(){
  show('main');
}

function lock(){
  input="";
  index=0;
  updateDots();
  show('lock');
}
