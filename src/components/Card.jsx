import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import Photo from "./Photo";

export default function Card() {
    return (
        <div className="card">
            <Photo />
            <Contact />
            <About />
            <Footer />
        </div>
    );
}
