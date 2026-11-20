import DateTime from '../components/Date'
import Mainbar from '../components/Mainbar'
import hero from '../assets/hero.png'
import Video from '../components/Video'
import Audio from '../components/Audio'
import AuthHOCExample from '../components/AuthHOCExample'
function HeroImage(){
  const tile = <img src={hero}/>;
  return tile;
}

function HomePage() {
  const date = new Date();

  return (
    <>
      <Video/>
      <Audio/>
      <DateTime currentTime={date.toLocaleTimeString()} />
      <HeroImage />
      <Mainbar mainbar="Mainbar" />
      <AuthHOCExample view="profile" isLoggedIn={true} name="Shetty" email="shetty@example.com" />
    </>
  )
}

export default HomePage
