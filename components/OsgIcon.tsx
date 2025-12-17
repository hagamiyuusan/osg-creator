import Image from "next/image";

export default function OsgIcon({ className = "w-5 h-5" }: { className?: string }) {
    return (
        <Image
            src="/images/osg-logo.png"
            alt="OSG Global"
            width={20}
            height={20}
            className={className}
        />
    );
}
