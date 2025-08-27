
import style from './addpropbtn.module.scss'
import Link from 'next/link';
import Image from 'next/image';
import { useTranslation } from 'next-i18next';
function AddPropBtn() {
    const { t } = useTranslation('header');
    return (
        <div className={style.AddProperty}>
            <Link href="/" className={style.link}>
                {t('addproperty')}
                <Image src="/assets/img/Vector.png" alt="Logo" width={15} height={15} />
            </Link>

        </div>
    );
}

export default AddPropBtn;