import Link from "next/link";
import styles from "./UserCart.module.scss"
import Image from "next/image";
import { useTranslation, UseTranslation } from "next-i18next";
interface UserCartProps {
  userImgsrc: string;
  userName: string;
  userPosition: string;
  userPropQuantity: number;
}
export default function UserCart({ userImgsrc, userName, userPosition, userPropQuantity }: UserCartProps) {
  const { t } = useTranslation("common");
  return (
    <div className={styles.userCart}>
      <div className={styles.userImage}>
        <Image src={userImgsrc} alt={userImgsrc} width={161} height={161} />
      </div>
      <div className={styles.userCartInfo}>
        <Link href="/">{userName}</Link>
        <p className={styles.userPosition}>{userPosition}</p>
        <p className={styles.userProperities}><span>{userPropQuantity}</span>{t("Properties")}</p>
      </div>
    </div>
  );
}
