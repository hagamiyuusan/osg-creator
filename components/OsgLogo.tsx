import Image from "next/image";

export default function OsgLogo({ className = "" }: { className?: string }) {
    return (
        <Image
            src="/images/osg-logo.png"
            alt="OSG Global"
            width={79}
            height={15}
            className={className}
        />
    );
}
