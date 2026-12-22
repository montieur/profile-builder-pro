import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-sm text-muted-foreground">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Jordy Jonathan Monteiro de Azevêdo · João Pessoa, PB ·{" "}
          <Link to="/privacidade" className="hover:text-primary hover:underline">
            Política de Privacidade
          </Link>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
