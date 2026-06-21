import "bootstrap-icons/font/bootstrap-icons.css";

export default function Footer() {
    return (
        <div className="footer">
            <a
                className="twitter"
                href="https://x.com/erfanmostafiz"
                target="_blank"
                rel="noopener noreferrer"
            >
                <i className="bi bi-twitter-x"></i>
            </a>
            <a
                className="facebook"
                href="https://www.facebook.com/erfanmostafiz/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <i className="bi bi-facebook"></i>
            </a>
            <a
                className="instagram"
                href="https://www.instagram.com/erfanmost/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <i className="bi bi-instagram"></i>
            </a>
            <a
                className="github"
                href="https://www.github.com/erfanmostafiz/"
                target="_blank"
                rel="noopener noreferrer"
            >
                <i className="bi bi-github"></i>
            </a>
        </div>
    );
}
