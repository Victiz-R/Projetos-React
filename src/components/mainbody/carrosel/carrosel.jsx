import './carrosel.css';
import {motion} from 'framer-motion'
import { useState, useEffect, useRef } from 'react';



import image1 from'../carrosel/imgs/cotelinha1.jpg'
import image2 from'../carrosel/imgs/cotelinha2.jpeg'
import image3 from'../carrosel/imgs/frango.jpg'

import '../carrosel/carrosel.css'

  const images = [image1, image2, image3]
export function Carrosel() {
  //Inicio do componente
  const [activeIndex, setActiveIndex] = useState(0);
  const intervaleRef = useRef(null);

  //Efeito para iniciar o carrosel automaticamente
  useEffect(() =>{
    startAutoPlay();
    return () => stopAutoPlay();//Limpa quando desmonta
  }, []);

  //Funções do autoplay e controle
  const startAutoPlay = () =>{
    stopAutoPlay();
    intervaleRef.current = setInterval(() => {
      setActiveIndex(prev => (prev +1) % images.length);
    }, 3000);//Quanto tempo em segundos para ir de next
  };

  const stopAutoPlay = () => {
    if (intervaleRef.current) clearInterval(intervaleRef.current)
  };
    //Funções das setas
  const netxSlide = () =>{
    setActiveIndex(prev => (prev + 1) % images.length);
    startAutoPlay(); //reinicia o tempo
  };
  const prevSlide = () => {
    setActiveIndex(prev => (prev - 1 + images.length) % images.length);
    startAutoPlay();
  }
  const handleMouseEnter = () =>{
    stopAutoPlay();
  };

  const handleMouseLeave = () => {
    startAutoPlay();
  }
return (
  <div className="Carrosel">
    <div className='carrousel' onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <motion.div className='inner' 
        style={{
          display:'flex',
          width:`${images.length * 110}%`,
          transform:`translateX(-${activeIndex * (90 / images.length)}%)`,
        }}>
        {images.map((image, index) =>(
          <motion.div className='itens' key={index}>
            <img src={image} className='imgcarrousel' alt={`Imagem ${index + 1}`} />
          </motion.div>
        ))}
      </motion.div>
      <div id='textbody'>
      <h3>Um pouco da gente!</h3>
      <br />
      <p>
        <strong>Restaurante Costelinha do Bigode</strong> Fundado por Zezão, o Costelinha do Bigode é um restaurante que traz o melhor da comida caseira, com receitas passadas de geração em geração. Iniciado como um pequeno negócio familiar, o restaurante é conhecido por sua costelinha suculenta, feita com um tempero especial que virou segredo da casa. O cardápio também inclui pratos clássicos da culinária brasileira, preparados com ingredientes frescos e com aquele sabor acolhedor de comida feita em casa. Com um ambiente simples e aconchegante, o Costelinha do Bigode é o lugar ideal para quem busca uma refeição saborosa, repleta de tradições e carinho, como as que se compartilham entre familiares.
      </p>
      </div>
    </div>
    {/* Botões removidos */}
  </div>
);

}

export default Carrosel;
