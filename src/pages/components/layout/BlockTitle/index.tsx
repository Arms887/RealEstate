import styles from './blockTitle.module.scss'
import ToCatalog from '../../ui/ToCatalog';
interface BlockTitle{
    title: string;
    text: string;
linkText:string;
onCatalogClick?: () => void;
}
export default function BlockTitle({ title, linkText,text,onCatalogClick }: BlockTitle) {

  return (
    <div className={styles.blockTitle}>
        <p className={styles.blockTitleText}>{title}</p>
    <div className={styles.blockTitleBottom}>
      <div className={styles.left}>
        <p>{text}</p>
      </div>
      <ToCatalog onClick={onCatalogClick} linkText={linkText}/>
    </div>
    </div>
  );
}
