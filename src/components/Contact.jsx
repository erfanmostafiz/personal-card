import { Mail } from "lucide-react";
import { BsLinkedin } from "react-icons/bs";
//
export default function Contact() {
    return (
        <div className="contact">
            <h1 className="cardName">Erfan Mostafiz</h1>
            <h3 className="cardTitle">Frontend Developer</h3>
            <a className="cardLink" href="https://erfanmostafiz.bio/">
                erfanmostafiz.bio
            </a>
            <div className="Buttons">
                <a href="mailto:erfan.mostafiz@gmail.com" className="emailBtn">
                    <span className="emailIcon">
                        <Mail size={16} />
                    </span>
                    <span className="emailText">Email</span>
                </a>

                <a
                    href="https://www.linkedin.com/in/erfanmostafiz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="linkedinBtn"
                >
                    <span className="linkedinIcon">
                        <BsLinkedin size={16} color="#FFFFFF" />
                    </span>
                    <span className="linkedinText">Linkedin</span>
                </a>
            </div>
        </div>
    );
}
