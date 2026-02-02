import imgImage20 from "figma:asset/a320f0bae09661f6e6f51704e15a318a6269c60b.png";
import imgImage24 from "figma:asset/b8c883e5fb63d527bbc3ae1d5e5570284c36e60c.png";
import imgImage25 from "figma:asset/bdfa55f1b3760d4df0c52dd942e5c380ea967920.png";
import imgImage26 from "figma:asset/400e84aa653a592c0cb857598ef1633976390527.png";

function SystemUiLogin() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[318px]" data-name="SystemUI-login">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[312px] left-0 top-0 w-[316.878px]" data-name="image 20">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage20} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function SystemUiHome() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[318px]" data-name="SystemUI-home">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[326px] left-0 top-0 w-[318px]" data-name="image 24">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage24} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function SystemUiAttendance() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[318px]" data-name="SystemUI-attendance">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[361px] left-0 top-0 w-[318px]" data-name="image 25">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage25} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function SystemUiAdministrator() {
  return (
    <div className="bg-white h-[150px] relative rounded-[8px] shrink-0 w-[318px]" data-name="SystemUI-administrator">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute h-[514px] left-0 top-0 w-[318px]" data-name="image 26">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage26} />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-start flex flex-wrap gap-[24px] items-start relative shrink-0 w-[664px]">
      <SystemUiLogin />
      <SystemUiHome />
      <SystemUiAttendance />
      <SystemUiAdministrator />
    </div>
  );
}

export default function Container() {
  return (
    <div className="bg-[#f7f7f0] content-stretch flex flex-col items-center p-[32px] relative rounded-[8px] size-full" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#bec6b9] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Frame />
    </div>
  );
}