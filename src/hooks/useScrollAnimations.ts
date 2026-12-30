import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimations(deps: unknown[] = []) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // Hero parallax + rounded bottom morph
      if (window.innerWidth > 768) {
        document.querySelectorAll<HTMLElement>(".Hero_Wrapper .Parallax_Back_Hero").forEach((el) => {
          gsap.to(el, {
            ease: "none",
            y: "70%",
            scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
          });
          const img = el.querySelector("img");
          if (img) {
            gsap.to(img, {
              ease: "none",
              scale: 1.4,
              scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
            });
          }
          const wrapper = el.closest(".Hero_Wrapper");
          if (wrapper) {
            gsap.to(wrapper, {
              ease: "none",
              borderRadius: "0 0 5rem 5rem",
              minHeight: "90vh",
              scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
            });
          }
        });
      }

      // Parallax fronts & backs
      document.querySelectorAll<HTMLElement>(".Parallax_Front").forEach((item) => {
        const displacement = item.dataset.pDisplace || "-75%";
        gsap.to(item, {
          ease: "none",
          y: displacement,
          scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      document.querySelectorAll<HTMLElement>(".Parallax_Back").forEach((item) => {
        const displacement = item.dataset.pDisplace || "50%";
        gsap.to(item, {
          ease: "none",
          y: displacement,
          scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      // Window_Image scroll reveal
      document.querySelectorAll<HTMLElement>(".Window_Image").forEach((win) => {
        if (win.classList.contains("No_Anim")) return;
        const limit = win.querySelector(".Window_Image_Limit");
        const img = win.querySelector(".Window_Image_Container img");
        if (limit) {
          gsap.to(limit, {
            ease: "power1.out",
            width: "100%",
            height: "100%",
            scrollTrigger: { trigger: win, start: "top bottom", end: "bottom center+=200px", scrub: true },
          });
        }
        if (img) {
          gsap.to(img, {
            ease: "none",
            scale: 1,
            scrollTrigger: { trigger: win, start: "top bottom", end: "top center", scrub: true },
          });
        }
      });

      // Collections CTA Button scale pop
      document.querySelectorAll<HTMLElement>(".Collections_CTA_Button").forEach((btn) => {
        gsap.to(btn, {
          scrollTrigger: btn,
          scale: 1.2,
          ease: "expo.out",
          duration: 1.5,
        });
      });

      // Curved textPath scroll animation
      document.querySelectorAll<SVGSVGElement>(".Collections_CTA_Title_SVG").forEach((svg) => {
        const tp = svg.querySelector("textPath");
        if (tp) {
          gsap.to(tp, {
            ease: "none",
            attr: { startOffset: 20 },
            scrollTrigger: { trigger: svg, start: "top bottom+=40", end: "bottom top", scrub: true },
          });
        }
      });

      // Word slide-up animations
      document.querySelectorAll<HTMLElement>(".Cool_Text_Anim.Words").forEach((anim) => {
        if (anim.classList.contains("Hero_Heading")) return;
        const spans = anim.querySelectorAll(".Word > span");
        if (spans.length) {
          gsap.from(spans, {
            delay: 0.25,
            scrollTrigger: anim,
            stagger: { amount: 0.5 },
            ease: "expo.out",
            duration: 1.4,
            rotation: 12,
            y: "101%",
          });
        }
      });

      // Fade animations
      document.querySelectorAll<HTMLElement>(".Cool_Anim.Fade").forEach((anim) => {
        gsap.from(anim, {
          scrollTrigger: anim,
          duration: 1,
          opacity: 0,
          y: "3rem",
          delay: 0.2,
          ease: "expo.out",
        });
      });

      // About Timeline line & anchors
      document.querySelectorAll<HTMLElement>(".Timeline_Line").forEach((timeline) => {
        const inner = timeline.querySelector(".Timeline_Inner");
        const anchors = timeline.querySelectorAll(".Timeline_Anchor");
        if (inner) {
          gsap.to(inner, {
            ease: "none",
            height: "100%",
            scrollTrigger: {
              trigger: timeline,
              start: "top center+=100px",
              end: "bottom center+=100px",
              scrub: true,
            },
          });
        }
        anchors.forEach((a) => {
          ScrollTrigger.create({
            trigger: a,
            start: "top center+=100px",
            end: "bottom center+=100px",
            onEnter: () => a.classList.add("Passed"),
            onLeaveBack: () => a.classList.remove("Passed"),
          });
        });
      });
    });

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, deps);
}
