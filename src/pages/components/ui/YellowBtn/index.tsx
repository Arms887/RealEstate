import styles from "./yellowBtn.module.scss"
import Link from 'next/link';

interface YellowBtnProps {
  buttonText?: string;      // текст кнопки (опционально)
  href: string;             // куда ведёт кнопка
  children?: React.ReactNode; 
}

function YellowBtn({ buttonText, href, children }: YellowBtnProps) {
  return (
      <Link className={styles.yellowBtn} href={href}>
        {buttonText && <span>{buttonText}</span>}
        {children}
      </Link>
  );
}

export default YellowBtn;
