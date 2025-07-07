import NavBar from "@/components/NavBar";
import {InteractiveHoverButton} from "@/components/magicui/interactive-hover-button";
import {AnimatedSubscribeButton} from "@/components/magicui/animated-subscribe-button";
import FlowerAnimation from "@/components/FlowerAnimation";

export default function Home() {
  return (
      <>
          <FlowerAnimation
          />
          <NavBar/>
          <InteractiveHoverButton className={"bg-amber-300"}  >Register</InteractiveHoverButton>
          <AnimatedSubscribeButton>
                <span>Subscribe</span>
                <span>Subscribed</span>
          </AnimatedSubscribeButton>
      </>
  );
}
