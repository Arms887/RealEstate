"use client";

import { useEffect, useState } from "react";
import styles from "./header.module.scss";
import Link from "next/link";
import Image from "next/image";
import HeaderButton from "@/pages/components/ui/HeaderButton";
import AddProperty from "@/pages/components/ui/AddPropBtn";
import { useTranslation } from "next-i18next";
import { Select } from "antd";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation("header");

  const handleScroll = () => setScrolled(window.scrollY > 50);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLanguageChange = (value: string) => {
    i18n.changeLanguage(value);
  };

  return (
    <header
      className={`${styles.headerBlock} ${scrolled ? styles.scrolled : ""}`}
    >
      <div className="container">
        <div className={styles.headerMainBlock}>
          <Link href="/">
            <Image
              src="/assets/img/div.logo.png"
              alt="Logo"
              width={153}
              height={44}
            />
          </Link>

          <div className={styles.BuyRent}>
            <HeaderButton />
            <p>{t("rent")}</p>
          </div>

          <div className={styles.headerRight}>
            <AddProperty />
            <button>{t("login")}</button>

            {/* Белый Select */}
            <Select
            className={styles.selectLanguage}
              value={i18n.language}
              onChange={handleLanguageChange}
              bordered={false}
              menuItemSelectedIcon={null}
              dropdownStyle={{ background: "white" }}
              suffixIcon={null}   
              style={{
                width: 70,
                background: "transparent",
                color: "white",
              }}
              options={[
                { value: "en", label: "EN" },
                { value: "ru", label: "RU" },
              ]}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
