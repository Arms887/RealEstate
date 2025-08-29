import styles from './searcher.module.scss';
import { useState } from 'react';
import { useTranslation } from 'next-i18next';
export default function Searcher() {
  const [activeDiv, setActiveDiv] = useState(1);
  const { t } = useTranslation("common");

  return (
    <div className={styles.SearchParentBlock}>
      <div className={styles.SearchBlock}>
        <div className={styles.SearchBlockTop}>
          <div className={activeDiv === 1 ? styles.active : styles.inactive}
            onClick={() => setActiveDiv(1)}><p>{t("SearcherAI")}</p></div>
          <div className={activeDiv === 2 ? styles.active : styles.inactive}
            onClick={() => setActiveDiv(2)}><p>{t("SearcherTraditional")}</p></div>
        </div>
        <div className={styles.MainSearch}>
          <input type="text" placeholder={t("SearcherPlaceholder")} />
          <button><svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M8.58861 2.09494C5.00225 2.09494 2.09494 5.00225 2.09494 8.58861C2.09494 12.175 5.00225 15.0823 8.58861 15.0823C12.175 15.0823 15.0823 12.175 15.0823 8.58861C15.0823 5.00225 12.175 2.09494 8.58861 2.09494ZM0.5 8.58861C0.5 4.12139 4.12139 0.5 8.58861 0.5C13.0558 0.5 16.6772 4.12139 16.6772 8.58861C16.6772 13.0558 13.0558 16.6772 8.58861 16.6772C4.12139 16.6772 0.5 13.0558 0.5 8.58861Z" fill="#181A20" />
            <path fill-rule="evenodd" clip-rule="evenodd" d="M13.1741 13.1741C13.4855 12.8626 13.9904 12.8626 14.3019 13.1741L18.2664 17.1386C18.5779 17.4501 18.5779 17.955 18.2664 18.2664C17.955 18.5779 17.4501 18.5779 17.1386 18.2664L13.1741 14.3019C12.8626 13.9904 12.8626 13.4855 13.1741 13.1741Z" fill="#181A20" />
          </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
