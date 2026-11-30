---
title: "test post"
description: "Lorem ipsum dolor sit amet"
pubDate: "Jul 22 2022"
heroImage: "../../assets/blog-placeholder-2.jpg"
---


 ---
import BaseHead from "../components/BaseHead.astro";
import Footer from "../components/Footer.astro";
import Header from "../components/Header.astro";
import { SITE_DESCRIPTION, SITE_TITLE } from "../consts";
import { HeroSection } from "../components/HeroSection.tsx";
import HashBlog from "../components/HashBlog.astro";
 ---

<!doctype html>
<html lang="en">
  <head>
    <BaseHead title={SITE_TITLE} description={SITE_DESCRIPTION} />
  </head>
  <body>
    <Header />
    <main>
      <HeroSection />
      <HashBlog />
    </main>
    <Footer />
  </body>
</html>