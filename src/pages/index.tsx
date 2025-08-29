import Header from "./components/layout/Header/Header";
import Footer from "./components/layout/Footer";
import styles from "./index.module.scss";
import Image from "next/image";
import Searcher from "./components/layout/Searcher";
import BlockTitle from "./components/layout/BlockTitle";
import HomeCart from "./components/layout/HomeCart";
import Modal from "./components/layout/Modal";
import CustomSlider from "./components/layout/CastomSlider";
import DotSlider from "./components/layout/DotsSlider"
import UserCart from "./components/UserCart";
import ArticleCart from "./components/layout/ArticleCart";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { Row, Col } from "antd";
import { useState } from "react";
import YellowBtn from "./components/ui/YellowBtn";

interface Cart {
  imgsrc: string;
  homeName: string;
  homeGeo: string;
  bedQuantity: number;
  bathQuantity: number;
  geoSize: number;
  cost: number;
};
interface User {
  userImgsrc: string;
  userName: string;
  userPosition: string;
  userPropQuantity: number;
}
interface Articles {
  imgsrc: string;
  articleTitle: string;
  articleText: string;
}
const colors = [
  { color: "#EB6753", bg: "#FFEDD5" },
  { color: "#16A387", bg: "#DCFCE7" },
  { color: "#9333EA", bg: "#F3E8FF" },
  { color: "#4F669A", bg: "#C4D3F5" },
];

export default function Home() {
  const { t } = useTranslation(["common", "carts", "users", "articles"]);
  const title: string = t("WhyChooseUs.title");
  const cta: string = t("WhyChooseUs.cta");
  const cartsArray = t("carts", { ns: "carts", returnObjects: true }) as Cart[];
  const features: string[] = t("WhyChooseUs.features", { returnObjects: true }) as string[];
  const users = t("users", { ns: "users", returnObjects: true }) as User[];
  const articles = t("articles", { ns: "articles", returnObjects: true }) as Articles[];
  const btnsInfo: string[] = t("SectionFourButtons", { returnObjects: true }) as string[];
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isArticleModalOpen, setIsArticleModalOpen] = useState<boolean>(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState<boolean>(false);
  return (
    <div>
      <Header />

      <section className={styles.FirstSection}>
        <div className={styles.FirstSectionMainBlock}>
          <div className="container">
            <div className={styles.FirstSectionContent}>
              <h1>{t("MainPageTitle")}</h1>
              <h3>{t("MainPageText")}</h3>
              <Searcher />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.SecondSection}>
        <div className="container">
          <div className={styles.SecondSectionMainBlock}>
            <BlockTitle
              onCatalogClick={() => setIsModalOpen(true)}
              title={t("Featured Listings")}
              linkText={t("ViewAll")}
              text={t("Discover all featured listings")}
            />

            <div className={styles.SecondSectionContent}>
              <Row gutter={[16, 16]}>
                {cartsArray.slice(0, 8).map((item: Cart, index: number) => (
                  <Col
                    className="d-flex justify-center"
                    key={index}
                    xs={24}
                    sm={24}
                    md={12}
                    lg={8}
                    xl={6}
                  >
                    <HomeCart {...item} />
                  </Col>
                ))}
              </Row>

              <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <Row gutter={[16, 16]}>
                  {cartsArray.map((item: Cart, index: number) => (
                    <Col
                      className="d-flex justify-center"
                      key={index}
                      xs={24}
                      sm={24}
                      md={12}
                      lg={8}
                      xl={6}
                    >
                      <HomeCart {...item} />
                    </Col>
                  ))}
                </Row>
              </Modal>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.ThirdSection}>
        <div className="container">
          <div className={styles.ThirdSectionMainBlock}>
            <Row gutter={[16, 57]} align="middle" style={{ height: "600px" }}>
              <Col className="d-flex justify-center" xs={24} md={24} xl={10}>
                <div className={styles.ThirdSectionLeft}>
                  <h2>{title}</h2>
                  <ul>
                    {features.map((feature: string, index: number) => (
                      <li key={index}>
                        <Image
                          src="/assets/img/List → Item.png"
                          alt="List"
                          width={25}
                          height={25}
                        />
                        <Link href="/">{feature}</Link>
                      </li>
                    ))}
                  </ul>
                  <p>{cta}</p>
                </div>
              </Col>

              <Col className="d-flex" xs={24} md={24} xl={14}>
                <div className={styles.ThirdSectionRight}>
                  <Image
                    src="/assets/img/be9f575d3224cef79f2ef430dfe4b2613c80f788.jpg"
                    alt="ThirdSectionRight1"
                    width={270}
                    height={350}
                    style={{ maxWidth: "100%", height: "auto" }}
                  />
                  <Image
                    src="/assets/img/9e60c3d2ca0c0da60d484442352c09cf37426d87.jpg"
                    alt="ThirdSectionRight2"
                    width={370}
                    height={520}
                    style={{ maxWidth: "100%", height: "auto" }}
                  />
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </section>
      <section className={styles.FourSection}>
        <div className="container">
          <div className={styles.SectionFourMainBlock}>
            <p className={styles.SectionFourTitle}>{t("SectionFourTitle")}</p>
            <div className={styles.SectionFourBtns}>
              <Row gutter={[16, 16]} justify="center">
                {btnsInfo.map((btn: string, index: number) => (
                  <Col
                    key={index}
                    xs={12}
                    sm={12}
                    md={8}
                    lg={6}
                    xl={6}
                    style={{ display: "flex", justifyContent: "center" }}
                  >
                    <button style={{ color: colors[index].color, background: colors[index].bg }}>{btn}</button>
                  </Col>
                ))}
              </Row>
            </div>
            <div className={styles.SectionFourSlider}>
              <CustomSlider>
                {cartsArray.map((item: Cart, index: number) => (
                  <HomeCart {...item} />
                ))}
              </CustomSlider>
            </div>
            <div onClick={() => setIsModalOpen(true)} className={styles.SectionFourBtn}>
              <YellowBtn href="/">{t("SeeAllProperties")}<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 0.693333V11.04C16 11.2178 15.9378 11.3778 15.8133 11.52C15.6889 11.6622 15.5289 11.7333 15.3333 11.7333C15.1378 11.7333 14.9689 11.6622 14.8267 11.52C14.6844 11.3778 14.6133 11.2178 14.6133 11.04V2.34667L1.17333 15.7867C1.03111 15.9289 0.862222 16 0.666667 16C0.471111 16 0.311111 15.9378 0.186667 15.8133C0.0622222 15.6889 0 15.5289 0 15.3333C0 15.1378 0.0711111 14.9689 0.213333 14.8267L13.6533 1.38667H4.96C4.78222 1.38667 4.62222 1.31556 4.48 1.17333C4.33778 1.03111 4.26667 0.862222 4.26667 0.666666C4.26667 0.47111 4.33778 0.31111 4.48 0.186666C4.62222 0.0622215 4.78222 0 4.96 0H15.3067C15.52 0 15.6889 0.0622215 15.8133 0.186666C15.9378 0.31111 16 0.48 16 0.693333Z" fill="#181A20" />
              </svg>
              </YellowBtn>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.FiveSection}>
        <div className="container">
          <div className={styles.FiveSectionMainBlock}>
            <BlockTitle
              onCatalogClick={() => setIsUserModalOpen(true)}
              title={t("Our Exclusive Agents")}
              linkText={t("See All Agents")}
              text={t("OEXText")}
            />
            <Modal isOpen={isUserModalOpen} onClose={() => setIsUserModalOpen(false)}>
              <Row gutter={[16, 16]}>
                {users.map((item, index) => (
                  <Col
                    className="d-flex justify-center"
                    key={index}
                    xs={24}
                    sm={24}
                    md={12}
                    lg={8}
                    xl={6}
                  >
                    <UserCart userImgsrc={item.userImgsrc} userName={item.userName} userPosition={item.userPosition} userPropQuantity={item.userPropQuantity} />
                  </Col>
                ))}
              </Row>
            </Modal>
            <div>
              <DotSlider>
                {users.map((item) => (
                  <UserCart userImgsrc={item.userImgsrc} userName={item.userName} userPosition={item.userPosition} userPropQuantity={item.userPropQuantity} />
                ))}
              </DotSlider>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.SixSection}>
        <div className="container">
          <div className={styles.SixSectionMainBlock}>
            <BlockTitle
              onCatalogClick={() => setIsArticleModalOpen(true)}
              title={t("SixSectionTitle")}
              linkText={t("ViewAll")}
              text={t("SixSectionText")}
            />
            <div className={styles.SixSectionContent}>
              {articles.map((item) => (
                <ArticleCart articleCartsrc={item.imgsrc} articleCartName={item.articleTitle} articleCartText={item.articleText} />
              ))}
            </div>
            <Modal isOpen={isArticleModalOpen} onClose={() => setIsArticleModalOpen(false)}>
              <Row gutter={[16, 16]}>
                {articles.map((item, index) => (<Col
                  className="d-flex justify-center"
                  key={index}
                  xs={24}
                  sm={24}
                  md={12}
                  lg={8}
                  xl={6}
                >
                  <ArticleCart articleCartsrc={item.imgsrc} articleCartName={item.articleTitle} articleCartText={item.articleText} />
                </Col>
                ))}
              </Row>
            </Modal>
          </div>
        </div>
      </section>
      <section className={styles.SevenSection}>
        <div className={styles.SubscribeBack}>
          <div className="container">
            <div className={styles.SevenSectionMainBlock}>
              <Row gutter={[16, 16]} justify="space-between" className={styles.SevenSectionRow}>
                <Col>
                  <p>{t("SevenSectionTitle")}</p>
                  <p>{t("SevenSectionText")}</p>
                </Col>
                <Col>
                  <div className={styles.SectionSevenContentRight}>
                    <input type="text" placeholder={t("SevenSectionInputPlaceholder")} />
                    <YellowBtn href="/"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.40775 19.3161C3.9352 19.3161 3.53296 19.1502 3.20103 18.8183C2.86909 18.4863 2.70312 18.084 2.70312 17.6113V6.38449C2.70312 5.9118 2.86909 5.5095 3.20103 5.17756C3.53296 4.84565 3.9352 4.67969 4.40775 4.67969H19.5946C20.0672 4.67969 20.4694 4.84565 20.8013 5.17756C21.1333 5.5095 21.2992 5.9118 21.2992 6.38449V17.6113C21.2992 18.084 21.1333 18.4863 20.8013 18.8183C20.4694 19.1502 20.0672 19.3161 19.5946 19.3161H4.40775ZM19.9002 7.41999L12.4598 12.1969C12.3829 12.2354 12.3073 12.2671 12.2329 12.2921C12.1586 12.3171 12.0813 12.3296 12.0012 12.3296C11.921 12.3296 11.8438 12.3171 11.7695 12.2921C11.6951 12.2671 11.621 12.2354 11.5473 12.1969L4.10212 7.41999V17.6094C4.10212 17.6992 4.13097 17.7729 4.18867 17.8306C4.24637 17.8883 4.3201 17.9171 4.40985 17.9171H19.5925C19.6823 17.9171 19.756 17.8883 19.8137 17.8306C19.8714 17.7729 19.9002 17.6992 19.9002 17.6094V7.41999ZM12.0012 11.0181L19.7262 6.07869H4.27617L12.0012 11.0181ZM4.10212 7.63826V6.57301V6.59684V6.07869V6.59789V6.56616V7.63826Z" fill="#181A20" />
                    </svg>
                      {t("Subsribe")}
                    </YellowBtn>
                  </div>
                </Col>
              </Row>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "header", "carts", "users", "articles"])),
    },
  };
}
