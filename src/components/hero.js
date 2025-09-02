'use client'

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText, ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(SplitText, ScrollTrigger);

const Hero = () => {
  const videoRef = useRef();

  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const heroSplit = new SplitText(".title", { type: "chars, words" });

    const paragraphSplit = new SplitText(".subtitle", { type: "lines" });

    heroSplit.chars.forEach((char, i) => {
      char.classList.add('text-gradient')
    })

    //title animation
    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      ease:"expo.out",
      stagger:0.06,
      opacity: 0
    })

    //paragraph animation
    gsap.from(paragraphSplit.lines, {
      yPercent: 100,
      duration: 1.8,
      ease:"expo.out",
      stagger:0.06,
      opacity: 0,
      delay: 1
    })

    //leafs animation
    gsap.timeline({
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    })
    .to('.right-leaf', {y: 200}, 0)
    .to('.left-leaf', {y: -200}, 0)

    const startValue = isMobile ? 'top 50%' : 'center 60%'
    const endValue = isMobile ? '120% top' : 'bottom top'

    const videoTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: "video",
        start: startValue,
        end: endValue,
        scrub: true,
        pin: true
      }
    })

    videoRef.current.onloadedmetadata = () => {
      videoTimeline.to(videoRef.current, { 
          currentTime: videoRef.current.duration 
        }, 0)
    }
  }, [])

  return (
    <>
    <section id="hero" className="relative flex items-center justify-center h-screen overflow-hidden noisy">
      <h1 className="title text-slate-50">Welcome</h1>

      <img
        src="/images/hero-left-leaf.png"
        alt="Left Leaf"
        className="left-leaf"
      />

      <img
        src="/images/hero-right-leaf.png"
        alt="Right Leaf"
        className="right-leaf"
      />

      <div className="body">
        <div className="content">
          <div className="space-y-5 hidden md:block">
            <p>Some content here</p>
            <p>Hola</p>
            <p className="Subtitle">Some more content here</p>
          </div>

          <div className="view-cocktails">
            <p className="subtitle">View Cocktails</p>
            <a href="/cocktails" className="button">
              Explore Cocktails
            </a>
          </div>
        </div>
      </div>
    </section>

    <div className="video absolute inset-0">
      <video
        ref={videoRef}
        src="/videos/output.mp4"
        muted
        playsInline
        preload="auto"
        loop
      />
    </div>
    </>
  );
};

export default Hero;
