import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText as GSAPSplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, CustomEase, useGSAP);

const SplitText = ({
  text,
  children,
  className = "",
  delay = 25,
  duration = 0.8,
  ease = "power4.out",
  splitType = "words,lines",
  from = { opacity: 0, y: 35 },
  to = { opacity: 1, y: 0 },
  textAlign = "left",
  tag = "p",
  onLetterAnimationComplete,
  startDelay = 0,
  useScrollTrigger = false,
}) => {
  const ref = useRef(null);
  const animationCompletedRef = useRef(false);
  const onCompleteRef = useRef(onLetterAnimationComplete);
  const [fontsLoaded, setFontsLoaded] = useState(() => {
    return typeof document !== "undefined" && document.fonts?.status === "loaded";
  });

  useEffect(() => {
    onCompleteRef.current = onLetterAnimationComplete;
  }, [onLetterAnimationComplete]);

  useEffect(() => {
    if (!fontsLoaded && typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => setFontsLoaded(true));
    }
  }, [fontsLoaded]);

  useGSAP(
    () => {
      if (!ref.current || (!text && !children) || !fontsLoaded) return;

      const el = ref.current;
      if (el._rbsplitInstance) el._rbsplitInstance.revert();

      // Resolve easing curve safely with CustomEase
      let resolvedEase = ease;
      if (typeof ease === "string" && ease.startsWith("cubic-bezier(")) {
        const match = ease.match(/cubic-bezier\(([^)]+)\)/);
        if (match) {
          const easeId = `ce_${match[1].replace(/[^0-9a-zA-Z]/g, "_")}`;
          try {
            resolvedEase = CustomEase.create(easeId, match[1]);
          } catch {
            resolvedEase = "power4.out";
          }
        }
      } else if (Array.isArray(ease)) {
        const easeId = `ce_${ease.join("_").replace(/[^0-9a-zA-Z]/g, "_")}`;
        try {
          resolvedEase = CustomEase.create(easeId, ease.join(","));
        } catch {
          resolvedEase = "power4.out";
        }
      }

      // Initialize GSAP SplitText with lines and words masking
      const splitInstance = new GSAPSplitText(el, {
        type: splitType,
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
        reduceWhiteSpace: false,
        mask: "lines",
      });

      // Target lines or words
      let targets;
      if (splitType.includes("chars") && splitInstance.chars.length) {
        targets = splitInstance.chars;
      } else if (splitType.includes("words") && splitInstance.words.length) {
        targets = splitInstance.words;
      } else {
        targets = splitInstance.lines;
      }

      gsap.fromTo(
        targets,
        { ...from },
        {
          ...to,
          duration,
          ease: resolvedEase,
          delay: startDelay,
          stagger: delay / 1000,
          ...(useScrollTrigger
            ? {
                scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  once: true,
                },
              }
            : {}),
          onComplete: () => {
            animationCompletedRef.current = true;
            onCompleteRef.current?.();
          },
          willChange: "transform, opacity",
          force3D: true,
        }
      );

      el._rbsplitInstance = splitInstance;

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === el) st.kill();
        });
        if (el._rbsplitInstance) el._rbsplitInstance.revert();
      };
    },
    {
      dependencies: [
        text,
        delay,
        duration,
        ease,
        splitType,
        fontsLoaded,
        startDelay,
        useScrollTrigger,
      ],
      scope: ref,
    }
  );

  const Tag = tag || "p";

  return (
    <Tag
      ref={ref}
      style={{
        textAlign,
        display: "inline-block",
        whiteSpace: "pre-line",
        wordWrap: "break-word",
        willChange: "transform, opacity",
      }}
      className={className}
    >
      {children || text}
    </Tag>
  );
};

export default SplitText;
