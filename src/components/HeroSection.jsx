import styles from "./HeroSection.module.css";
import { trackWhatsApp, trackCatalog } from '../utils/analytics';
import blackFridayDesktop from "../assets/blackFridayDesktop.svg";
import blackFridayMobile from "../assets/blackFridayMobile.svg";

function openWhatsApp() {
  trackWhatsApp('hero')
  const phone = "5531988353453";
  const message = "Olá! Gostaria de solicitar um orçamento de telas e arames.";
  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
    "_blank",
  );
}

function openCatalog() {
  trackCatalog('hero')
  window.open(
    "https://drive.google.com/file/d/1TXneLvl9fgR62N28nvZgnx39W5abpgd1/view?usp=sharing",
    "_blank",
  );
}

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          {/* <picture>
            <source media="(max-width: 600px)" srcSet={blackFridayMobile}/>
            <img 
              className={styles.blackImage}
              src={blackFridayDesktop}
              alt="Promoção de Black Friday"
            />
          </picture> */}
          <img
            className={styles.iconeTelasVenus}
            src="./faviconBranco.svg"
            alt="Logo Telas Vênus"
          />
          <img
            className={styles.iconeTelasVenusPalavras}
            src="./telasVenusBranco.svg"
            alt="Telas Vênus"
          />
          <p className={styles.subtitle}>
            Segurança e qualidade para proteger o que você mais valoriza
          </p>

          <div className={styles.heroFeatures}>
            <div className={styles.featureItem}>
              <i className="fas fa-shield-alt"></i>
              <span>Máxima Segurança</span>
            </div>
            <div className={styles.featureItem}>
              <i className="fas fa-medal"></i>
              <span>Qualidade Garantida</span>
            </div>
          </div>

          <div className={styles.ctaContainer}>
            <a
              href="#"
              className={styles.btnPrimary}
              onClick={(e) => {
                e.preventDefault();
                openCatalog();
              }}
            >
              <i className="fas fa-book-open"></i>
              Ver Catálogo Completo
            </a>
            <a
              href="#"
              className={styles.btnSecondary}
              onClick={(e) => {
                e.preventDefault();
                openWhatsApp();
              }}
            >
              <i className="fab fa-whatsapp"></i>
              Solicitar Orçamento
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
