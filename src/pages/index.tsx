import Header from "./components/layout/Header/Header";
import styles from './index.module.scss';
import Image from "next/image";
import Searcher from "./components/layout/Searcher";
import BlockTitle from "./components/layout/BlockTitle";
import HomeCart from "./components/layout/HomeCart";
import Modal from "./components/layout/Modal";
import Link from "next/link";
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { Row, Col } from 'antd';
import { useState } from "react";
interface Cart {
  imgsrc: string;
  homeName: string;
  homeGeo: string;
  bedQuantity: number;
  bathQuantity: number;
  geoSize: number;
  cost: number;
}

export default function Home() {
  const { t } = useTranslation(["common", "carts"]);
  const cartsArray = t('carts', { ns: 'carts', returnObjects: true });
  const title = t("WhyChooseUs.title");
  const features = t("WhyChooseUs.features", { returnObjects: true });
  const cta = t("WhyChooseUs.cta");
  const [isModalOpen, setIsModalOpen] = useState(false);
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
                {cartsArray.slice(0, 8).map((item, index) => (
                  <Col className="d-flex justify-center"
                    key={index}
                    xs={24}   // на маленьких экранах 1 карточка
                    sm={24}   // на средних экранах 2 карточки
                    md={12}   // на md 2 карточки
                    lg={8}
                    xl={6}    // на больших экранах 4 карточки
                  >
                    <HomeCart
                      imgsrc={item.imgsrc}
                      homeName={item.homeName}
                      homeGeo={item.homeGeo}
                      bedQuantity={item.bedQuantity}
                      bathQuantity={item.bathQuantity}
                      geoSize={item.geoSize}
                      cost={item.cost}
                    />
                  </Col>
                ))}
              </Row>
              <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <Row gutter={[16, 16]}>
                  {cartsArray.map((item, index) => (
                    <Col className="d-flex justify-center"
                      key={index}
                      xs={24}   // на маленьких экранах 1 карточка
                      sm={24}   // на средних экранах 2 карточки
                      md={12}   // на md 2 карточки
                      lg={8}
                      xl={6}    // на больших экранах 4 карточки
                    >
                      <HomeCart
                        imgsrc={item.imgsrc}
                        homeName={item.homeName}
                        homeGeo={item.homeGeo}
                        bedQuantity={item.bedQuantity}
                        bathQuantity={item.bathQuantity}
                        geoSize={item.geoSize}
                        cost={item.cost}
                      />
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
           <Row gutter={[16, 16]} align="middle">
      <Col className="d-flex justify-center" xs={24} md={24} xl={12}>
        <div className={styles.ThirdSectionLeft}>
          <h2>{title}</h2>
          <ul>
            {features.map((feature, index) => (
              <li key={index}>
<Image src="/assets/img/List → Item.png" alt="List" width={25} height={25}/>
                <Link href="/">{feature}</Link>
              </li>
            ))}
          </ul>
          <p>{cta}</p>
        </div>
      </Col>
      <Col className="d-flex justify-center" xs={24} md={24} xl={12}>
        <div className={styles.ThirdSectionRight}>
          <Image src="/assets/img/be9f575d3224cef79f2ef430dfe4b2613c80f788.jpg" alt="ThirdSectionRight1" width={25} height={25}></Image>
          <Image src="/assets/img/9e60c3d2ca0c0da60d484442352c09cf37426d87.jpg" alt="ThirdSectionRight2" width={25} height={25}></Image>
        </div>
      </Col>
    </Row>
          </div>
        </div>
      </section>
    </div>
  );
}


export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "header", "carts"])),
    },
  };
}

