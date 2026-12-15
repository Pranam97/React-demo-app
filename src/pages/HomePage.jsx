import DateTime from '../components/Date'
import Mainbar from '../components/Mainbar'
import hero from '../assets/hero.png'
import Video from '../components/Video'
import Audio from '../components/Audio'
import AuthHOCExample from '../components/AuthHOCExample'
function HeroImage(){
  const tile = <img className="hero-image" src={hero} alt=""/>;
  return tile;
}

function HomePage() {
  const date = new Date();

  return (
    <div className="demo-page">
      <section className="demo-card">
        <h2>Video example</h2>
        <Video/>
      </section>
      <section className="demo-card">
        <h2>Audio example</h2>
        <Audio/>
      </section>
      <section className="demo-card home-info">
        <DateTime currentTime={date.toLocaleTimeString()} />
        <HeroImage />
        <Mainbar mainbar="Mainbar" />
        <AuthHOCExample view="profile" isLoggedIn={true} name="Shetty" email="shetty@example.com" />
      </section>
    </div>
  )
}

export default HomePage
