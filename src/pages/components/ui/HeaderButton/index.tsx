import style from "./headerbutton.module.scss"
import { useTranslation } from 'next-i18next';

function HeaderButton() {
        const {t} = useTranslation('header');
    return (
<button className={style.headerButton}>{t('buy')}</button>
    );
}

export default HeaderButton;