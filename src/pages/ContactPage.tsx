import ContactForm from '../components/forms/ContactForm';

import styles from './ContactPage.module.css';

const campaignImage =
  'https://images.unsplash.com/photo-1767564697243-c6a3d53c6282?q=80&w=928&auto=format&fit=crop';

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <section>
          <h1 className={styles.heading}>Contact</h1>

          <ContactForm />
        </section>

        <aside className={styles.campaign}>
          <img
            src={campaignImage}
            alt="Woman blowing snow from her gloves"
            className={styles.image}
            loading="lazy"
          />

          <p>
            Due to our Black Week sale, response times are estimated at 3–4
            days!
          </p>
        </aside>
      </div>
    </div>
  );
}
