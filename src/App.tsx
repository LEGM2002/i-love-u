import Hero from "./components/Hero";
import Memories from "./components/Memories";
import Letter from "./components/Letter";
import Gallery from "./components/Gallery";
/* import Timeline from "./components/Timeline"; */
import Footer from "./components/Footer";

function App(){
  return(
    <div className="overflow-hidden">
      <Hero/>
      <Memories/>
      <Letter/>
      <Gallery/>
      {/* <Timeline/> */}
      <Footer/>
    </div>
  )
}

export default App;