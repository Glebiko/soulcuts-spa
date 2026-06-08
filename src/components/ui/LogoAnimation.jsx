import * as LottieModule from "lottie-react";
import soulAnimation from "../../assets/images/soul-animation.json";

const Lottie =
  LottieModule.default?.default ||
  LottieModule.default ||
  LottieModule;

export default function LogoAnimation() {
  return (
    <span className="flex m-auto w-150 h-150 mt-[-150px] mb-[-150px]">
      <Lottie
        animationData={soulAnimation}
        loop
        autoplay
      />
    </span>
  );
}