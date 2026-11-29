const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Jordy Jonathan Monteiro de Azevêdo · João Pessoa, PB
        </p>
      </div>
    </footer>
  );
};

export default Footer;
