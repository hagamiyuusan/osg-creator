import { HTMLAttributes } from "react";
import Image from "next/image";

export default function OsgIconStatic({
    className = "",
    ...attrs
}: HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={className} {...attrs}>
            <Image
                src="/images/osg-logo.png"
                alt="OSG Global"
                width={24}
                height={24}
                style={{ width: "100%", height: "100%" }}
            />
        </div>
    );
}
