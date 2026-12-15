import Image from "next/image";

interface AvatarProps {
    src: string;
    alt: string;
    className?: string;
    width?: number;
    height?: number;
}

export default function Avatar({ src, alt, className, width = 40, height = 40 }: AvatarProps) {
  return (
    <div className={className}>
      <Image src={src} alt={alt} width={width} height={height} />
    </div>
  )
}
