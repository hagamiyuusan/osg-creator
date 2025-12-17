import Image from "next/image";

export default function Logo() {
  return (
    <Image
      src="/images/osg-logo.png"
      alt="OSG Global"
      width={110}
      height={15}
    />
  );
}
