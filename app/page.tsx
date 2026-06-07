import Image from "next/image";
import Navbar from "../app/component/navbar";
import Header from "../app/component/header";
import About from "../app/component/About";
import Work from "../app/component/work";
import Contact from "../app/component/contact";
import Footer from "../app/component/footer";

export default function Home() {
  return (
    <>
    <Navbar/>
    <Header/>
    <About/>
    <Work/>
    <Contact/>
    <Footer/>
    </>  
    );
}
