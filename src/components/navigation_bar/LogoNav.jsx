import logoDark from "../../assets/logodark.svg";
import logoLight from "../../assets/logolight.svg";

const LogoNav = ({ style, pStyleName, pStylePara }) => {
  return (
          <div className={style}>
          <img
            className="w-10 h-10"
            src={logoLight}
            alt="FocusFlow Logo Light"
          />
          <div className="flex flex-col justify-center ml-2">
            <h1 className={pStyleName}>
              FocusFlowStudio
            </h1>
            <p className={pStylePara}>
              YOUR SPACE TO FOCUS
            </p>
          </div>
        </div>
  );
};

export default LogoNav;
