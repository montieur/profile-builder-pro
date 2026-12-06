import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Privacy = () => {
  useEffect(() => {
    document.title = "Política de Privacidade | Jordy Monteiro";
    window.scrollTo(0, 0);
    return () => {
      document.title = "Jordy Monteiro | Geoprocessamento, Drones, LiDAR & 360°";
    };
  }, []);

  const resetConsent = () => {
    localStorage.removeItem("cookie-consent");
    window.location.href = "/";
  };

  const contactLink = (
    <a className="text-primary hover:underline" href="/#contato">
      seção Contato do site
    </a>
  );

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-3xl mx-auto px-6 py-16 text-muted-foreground leading-relaxed space-y-6">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:underline text-sm">
          <ArrowLeft size={16} /> Voltar ao site
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold text-foreground">Política de Privacidade</h1>
        <p className="text-sm">Última atualização: 29 de novembro de 2026</p>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground">1. Quem é o controlador</h2>
          <p>
            Este site é um portfólio profissional mantido por Jordy Jonathan Monteiro de Azevêdo,
            de João Pessoa, PB. Para qualquer assunto sobre seus dados, use os canais da {contactLink}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground">2. Quais dados são coletados</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong className="text-foreground">Dados de navegação (Google Analytics 4):</strong> páginas
              visitadas, tempo de permanência, tipo de dispositivo e navegador, localização aproximada
              (cidade/país) e cliques nos botões de contato (WhatsApp, e-mail, telefone e LinkedIn).
              Só são coletados com o seu consentimento.
            </li>
            <li>
              <strong className="text-foreground">Sua escolha de cookies:</strong> guardada no armazenamento
              local do seu navegador (<code>localStorage</code>), sem sair do seu dispositivo.
            </li>
            <li>
              <strong className="text-foreground">Mensagens que você enviar:</strong> o site não tem
              formulários. Se você me contatar por e-mail, telefone, WhatsApp ou LinkedIn, os dados
              que enviar ficam nessas plataformas e são usados apenas para responder a você.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground">3. Para que usamos</h2>
          <p>
            Entender como o site é usado e melhorá-lo, e responder a contatos profissionais. Não
            vendemos nem compartilhamos dados pessoais para publicidade.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground">4. Base legal</h2>
          <p>
            Consentimento (art. 7º, I, da LGPD) para as métricas de navegação, e legítimo interesse
            (art. 7º, IX) para responder a contatos que você mesmo inicia.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground">5. Compartilhamento</h2>
          <p>
            Os dados de navegação são processados pelo Google (Google Analytics), que pode armazená-los
            em servidores fora do Brasil. O site é hospedado no GitHub Pages, que registra dados
            técnicos de acesso (como endereço IP) para operar o serviço.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground">6. Seus direitos</h2>
          <p>
            Conforme a LGPD (art. 18), você pode pedir confirmação de tratamento, acesso, correção,
            anonimização, eliminação dos dados e revogação do consentimento, pelos canais da {contactLink}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground">7. Cookies e como mudar sua escolha</h2>
          <p>
            O Google Analytics só grava cookies depois que você clica em "Aceitar" no aviso. Se recusar,
            nenhum cookie de análise é gravado. Para mudar de ideia:
          </p>
          <button
            onClick={resetConsent}
            className="px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-muted/50 text-foreground transition-colors"
          >
            Rever minha escolha de cookies
          </button>
        </section>

        <section className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground">8. Alterações</h2>
          <p>Esta política pode ser atualizada. A data no topo indica a versão vigente.</p>
        </section>
      </main>
    </div>
  );
};

export default Privacy;
