import './Home.css';
import home from './home.png';
function Home(){
  return (
    <>
    <div className='home'>
      <h1>Welcome to ARK Solutions</h1>
      <p>
        ▶ ARK Solutions is a forward-thinking technology company dedicated to building reliable, scalable, and innovative digital solutions for modern businesses. We help startups, enterprises, and growing organizations turn ideas into powerful software products that drive real-world impact.</p>

<p>▶ At ARK Solutions, we specialize in web development, application design, and end-to-end software services tailored to your business needs. Our team combines technical expertise with creative problem-solving to deliver solutions that are fast, secure, and easy to scale as your business grows.</p>

<p>▶ We believe technology should simplify processes, improve efficiency, and create meaningful user experiences. By using modern frameworks, best development practices, and a client-first approach, we ensure every product we build meets high standards of quality and performance.</p>

<p>▶ Our mission is to empower businesses through smart technology and long-term partnerships. Whether you’re launching a new product, modernizing existing systems, or expanding your digital presence, ARK Solutions is committed to helping you succeed in a competitive digital world.
      </p>
      <img src={home} alt='home' className='img'></img>
    </div>
    </>
  );
};

export default Home;