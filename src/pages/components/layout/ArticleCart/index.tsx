import styles from "./article.module.scss"
import Link from "next/link";
import Image from "next/image";
interface ArticleCartProps{
    articleCartsrc: string;
    articleCartName: string;
    articleCartText: string;
}
export default function ArticleCart({articleCartName,articleCartText,articleCartsrc}:ArticleCartProps) {
  return (
    <div className={styles.articleBlock}>
<Image src={articleCartsrc} alt={articleCartName} width={370} height={260}/>
<Link href="/">{articleCartName}</Link>
<p>{articleCartText}</p>
    </div>
  );
}
