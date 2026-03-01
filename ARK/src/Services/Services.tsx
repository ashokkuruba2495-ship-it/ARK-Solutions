import './Services.css';
import srv from './srv.png';
function Services(){
  return (
    <>
    <div className='empty'>
      <h1>Our Services</h1>
      <div className="service">
        <p>Web Development</p>
        <p>Mobile App Development</p>
        <p>UI/UX Design</p>
        <p>Cloud & DevOps</p>
      </div>
      <img src={srv} alt='srv' className='img'/>
    </div>
    </>
  );
};

export default Services;