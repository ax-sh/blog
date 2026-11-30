export interface HeroSectionProps {}

// <!--<p>-->
// <!--	This template comes with a few integrations already configured in your{' '}-->
// <!--	<code>astro.config.mjs</code> file. You can customize your setup with{' '}-->
// <!--	<a href="https://astro.build/integrations">Astro Integrations</a> to add tools like-->
// <!--	Tailwind, React, or Vue to your project.-->
// <!--</p>-->

export function HeroSection(props: HeroSectionProps) {
  console.info('HeroSection', props);
  return (
    <section>
      <h1>🧑‍🚀 Hey There!</h1>
      <p>
        {/* Welcome to the official <a href="https://astro.build/">Astro</a> blog */}
        {/* starter template. This template serves as a lightweight, */}
        {/* minimally-styled starting point for anyone looking to build a personal */}
        {/* website, blog, or portfolio with Astro. */}
      </p>
      <p>Coming Soon:</p>
      <p>{import.meta.env.DEV ?? 'foo'}</p>
      {/* <ul> */}
      {/*  <li> */}
      {/*    Check out the included blog posts in <code>src/content/blog/</code> */}
      {/*  </li> */}
      {/*  <li> */}
      {/*    Customize the blog post page layout in{" "} */}
      {/*    <code>src/layouts/BlogPost.astro</code> */}
      {/*  </li> */}
      {/* </ul> */}
      {/* <p> */}
      {/*  Have fun! If you get stuck, remember to{" "} */}
      {/*  <a href="https://docs.astro.build/">read the docs</a> or{" "} */}
      {/*  <a href="https://astro.build/chat">join us on Discord</a> to ask */}
      {/*  questions. */}
      {/* </p> */}
      {/* <p> */}
      {/*  Looking for a blog template with a bit more personality? Check out{" "} */}
      {/*  <a href="https://github.com/Charca/astro-blog-template"> */}
      {/*    astro-blog-template */}
      {/*  </a>{" "} */}
      {/*  by <a href="https://twitter.com/Charca">Maxi Ferreira</a>. */}
      {/* </p> */}
    </section>
  );
}
