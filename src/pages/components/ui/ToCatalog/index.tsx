import styles from './toCatalog.module.scss'
interface ToCatalogProps {
  linkText: string;
  onClick?: () => void;
}
export default function ToCatalog({linkText,onClick}: ToCatalogProps) {
  return (
           <div onClick={onClick} className={styles.toCatalog}>
        <a href="#">{linkText}</a>
        <svg width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M15 1.0875V10.7875C15 10.9542 14.9417 11.1042 14.825 11.2375C14.7083 11.3708 14.5583 11.4375 14.375 11.4375C14.1917 11.4375 14.0333 11.3708 13.9 11.2375C13.7667 11.1042 13.7 10.9542 13.7 10.7875V2.6375L1.1 15.2375C0.966667 15.3708 0.808333 15.4375 0.625 15.4375C0.441667 15.4375 0.291667 15.3792 0.175 15.2625C0.0583333 15.1458 0 14.9958 0 14.8125C0 14.6292 0.0666667 14.4708 0.2 14.3375L12.8 1.7375H4.65C4.48333 1.7375 4.33333 1.67083 4.2 1.5375C4.06667 1.40417 4 1.24583 4 1.0625C4 0.879167 4.06667 0.729166 4.2 0.6125C4.33333 0.495833 4.48333 0.4375 4.65 0.4375H14.35C14.55 0.4375 14.7083 0.495833 14.825 0.6125C14.9417 0.729166 15 0.8875 15 1.0875Z" fill="#181A20"/>
</svg>


      </div>
  );
}